import os
import re
import json
import shutil
import subprocess
from datetime import datetime
from pathlib import Path
from typing import Optional, Dict, Any, List, Union

from telethon import TelegramClient
from telethon.tl.types import DocumentAttributeFilename, Message, DocumentAttributeVideo, Channel, Chat, User
from rich.console import Console
from rich.table import Table
from rich.prompt import Prompt
from rich.progress import (
    Progress,
    TextColumn,
    BarColumn,
    DownloadColumn,
    TransferSpeedColumn,
    TimeRemainingColumn,
)

console = Console()

VIDEO_EXTENSIONS = {".mp4", ".mkv", ".avi", ".mov", ".webm", ".flv", ".m4v", ".3gp", ".ts", ".wmv"}
PDF_EXTENSIONS = {".pdf"}

class MediaDownloader:
    def __init__(self, config):
        self.config = config
        self.client = TelegramClient(
            config.session_name,
            config.api_id,
            config.api_hash
        )
        self.history_path = Path(config.history_file)
        self.history = self._load_history()

    def _load_history(self) -> Dict[str, Any]:
        if self.history_path.exists():
            try:
                with open(self.history_path, "r", encoding="utf-8") as f:
                    return json.load(f)
            except Exception:
                console.print("[yellow]Warning: Could not read history file. Starting fresh history.[/yellow]")
        return {}

    def _save_history(self):
        try:
            with open(self.history_path, "w", encoding="utf-8") as f:
                json.dump(self.history, f, indent=2, ensure_ascii=False)
        except Exception as e:
            console.print(f"[red]Failed to save history: {e}[/red]")

    def sanitize_filename(self, name: str) -> str:
        """Removes illegal characters for cross-platform and Linux filenames."""
        clean = re.sub(r'[\\/*?:"<>|]', "_", name)
        clean = re.sub(r"\s+", "_", clean).strip("._")
        return clean or "unnamed_file"

    def get_caption_title(self, msg: Message) -> str:
        """Extracts first line of caption/text to provide a descriptive title for course files."""
        text = msg.message or msg.caption or ""
        if not text:
            return ""
        first_line = text.strip().split("\n")[0]
        # Trim long captions and sanitize
        clean = self.sanitize_filename(first_line[:60])
        return clean

    def get_media_info(self, msg: Message) -> Optional[Dict[str, str]]:
        """
        Determines media type and original filename for a message.
        Returns dict with 'type' ('pdf' or 'video') and 'filename', or None if not matching.
        """
        if not msg.media:
            return None

        doc = getattr(msg, "document", None)
        video = getattr(msg, "video", None)

        media_type = None
        orig_name = None

        # Check video media directly
        if video:
            media_type = "video"
        elif doc:
            mime = getattr(doc, "mime_type", "") or ""
            if mime.startswith("video/"):
                media_type = "video"
            elif mime in ("application/pdf", "application/x-pdf", "application/vnd.pdf"):
                media_type = "pdf"

        # Check attributes for original filename
        if doc and hasattr(doc, "attributes"):
            for attr in doc.attributes:
                if isinstance(attr, DocumentAttributeFilename):
                    orig_name = attr.file_name
                    ext = Path(orig_name).suffix.lower()
                    if ext in PDF_EXTENSIONS:
                        media_type = "pdf"
                    elif ext in VIDEO_EXTENSIONS:
                        media_type = "video"
                    break

        if not orig_name:
            if media_type == "pdf":
                orig_name = f"document_{msg.id}.pdf"
            elif media_type == "video":
                orig_name = f"video_{msg.id}.mp4"
            else:
                return None

        # Check file extension as final fallback
        ext = Path(orig_name).suffix.lower()
        if ext in PDF_EXTENSIONS:
            media_type = "pdf"
        elif ext in VIDEO_EXTENSIONS:
            media_type = "video"

        if not media_type:
            return None

        # Enhance generic names (e.g. document_1.pdf / video_1.mp4) using message caption
        caption_title = self.get_caption_title(msg)
        stem = Path(orig_name).stem
        if (stem.startswith("document_") or stem.startswith("video_") or len(stem) < 3) and caption_title:
            orig_name = f"{caption_title}{ext}"

        return {
            "type": media_type,
            "filename": orig_name
        }

    async def start(self):
        """Starts Telethon client session and authenticates user."""
        await self.client.start(phone=self.config.phone_number)
        me = await self.client.get_me()
        console.print(f"[bold green]✓ Authenticated as {me.first_name} (@{me.username or me.id})[/bold green]")

    async def select_dialog_interactively(self) -> Union[Channel, Chat, User, str]:
        """
        Fetches all joined Telegram channels and groups, presenting a numbered table
        so the user can select their DevOps study channel in one click.
        """
        console.print("\n[bold cyan]Fetching your joined channels and groups...[/bold cyan]")
        dialogs = []
        async for dialog in self.client.iter_dialogs():
            if dialog.is_channel or dialog.is_group:
                dialogs.append(dialog)

        if not dialogs:
            console.print("[yellow]No joined channels or groups found on your account.[/yellow]")
            return Prompt.ask("Enter Telegram Channel Username (@username) or Link").strip()

        table = Table(title="Your Joined Telegram Channels & Groups", show_header=True, header_style="bold magenta")
        table.add_column("#", justify="right", style="cyan", no_wrap=True)
        table.add_column("Type", style="green")
        table.add_column("Title", style="bold white")
        table.add_column("Username / ID", style="dim")

        for idx, d in enumerate(dialogs, 1):
            dtype = "Channel" if d.is_channel else "Group"
            username = f"@{d.entity.username}" if getattr(d.entity, "username", None) else f"ID: {d.id}"
            table.add_column
            table.add_row(str(idx), dtype, d.name, username)

        console.print(table)

        choice = Prompt.ask(
            "\nSelect channel number [1-{}] OR enter channel @username/link/search term".format(len(dialogs))
        ).strip()

        # If user selected a number
        if choice.isdigit():
            num = int(choice)
            if 1 <= num <= len(dialogs):
                selected = dialogs[num - 1]
                console.print(f"[bold green]Selected: {selected.name}[/bold green]")
                return selected.entity

        # Search by title match if user typed a keyword (e.g. "DevOps" or "Shubham")
        matches = [d for d in dialogs if choice.lower() in d.name.lower()]
        if len(matches) == 1:
            console.print(f"[bold green]Matched Channel: {matches[0].name}[/bold green]")
            return matches[0].entity
        elif len(matches) > 1:
            console.print(f"[yellow]Multiple channels matched '{choice}':[/yellow]")
            for idx, m in enumerate(matches, 1):
                console.print(f"  [{idx}] {m.name}")
            sub_choice = Prompt.ask("Select number", choices=[str(i) for i in range(1, len(matches) + 1)])
            return matches[int(sub_choice) - 1].entity

        return choice

    async def download_channel(
        self,
        channel_input: Union[str, Channel, Chat, User],
        output_dir: str,
        filter_pdf: bool = True,
        filter_video: bool = True,
        limit: Optional[int] = None,
        send_notify: bool = False
    ):
        """
        Iterates over channel messages in strict chronological order (oldest first),
        assigning incremental serial numbers and preserving upload timestamps.
        """
        output_path = Path(output_dir)
        output_path.mkdir(parents=True, exist_ok=True)

        if isinstance(channel_input, (Channel, Chat, User)):
            entity = channel_input
            channel_title = getattr(entity, "title", str(channel_input))
            channel_key = str(getattr(entity, "id", channel_input))
        else:
            console.print(f"[bold cyan]Resolving target: {channel_input}...[/bold cyan]")
            try:
                entity = await self.client.get_entity(channel_input)
                channel_title = getattr(entity, "title", str(channel_input))
                channel_key = str(getattr(entity, "id", channel_input))
            except Exception as e:
                console.print(f"[bold red]Failed to resolve channel '{channel_input}': {e}[/bold red]")
                return

        console.print(f"\n[bold green]Target Channel:[/bold green] [bold yellow]{channel_title}[/bold yellow]")
        console.print(f"[bold green]Output Directory:[/bold green] {output_path.resolve()}")

        # Load channel history state
        chan_history = self.history.get(channel_key, {
            "title": channel_title,
            "downloaded_ids": [],
            "last_index": 0
        })
        downloaded_ids = set(chan_history.get("downloaded_ids", []))

        console.print("[cyan]Scanning channel messages chronologically (oldest to newest)...[/cyan]")

        # Collect matching messages in chronological order (reverse=True -> oldest first)
        serial_index = 0
        skipped_count = 0
        download_queue: List[Dict[str, Any]] = []

        async for msg in self.client.iter_messages(entity, reverse=True, limit=limit):
            media_info = self.get_media_info(msg)
            if not media_info:
                continue

            m_type = media_info["type"]
            if (m_type == "pdf" and not filter_pdf) or (m_type == "video" and not filter_video):
                continue

            # Increment serial index for every matching item in channel sequence
            serial_index += 1

            msg_date = msg.date
            date_str = msg_date.strftime("%Y%m%d_%H%M%S")
            orig_name = media_info["filename"]
            stem = Path(orig_name).stem
            ext = Path(orig_name).suffix
            clean_stem = self.sanitize_filename(stem)

            # Format: 0001_20260801_103000_filename.pdf
            final_filename = f"{serial_index:04d}_{date_str}_{clean_stem}{ext}"
            file_dest = output_path / final_filename

            if msg.id in downloaded_ids or file_dest.exists():
                skipped_count += 1
                continue

            # Calculate estimated size
            file_size = 0
            if getattr(msg, "file", None) and getattr(msg.file, "size", None):
                file_size = msg.file.size
            elif getattr(msg, "document", None) and getattr(msg.document, "size", None):
                file_size = msg.document.size

            download_queue.append({
                "msg": msg,
                "dest": file_dest,
                "filename": final_filename,
                "serial_index": serial_index,
                "type": m_type,
                "date": msg_date,
                "size": file_size
            })

        total_found = serial_index
        total_to_download = len(download_queue)

        console.print(f"[bold white]Found {total_found} total matching items in channel serial sequence.[/bold white]")
        console.print(f"[bold yellow]Skipped {skipped_count} previously downloaded files.[/bold yellow]")
        console.print(f"[bold green]{total_to_download} new files queued for download.[/bold green]")

        if total_to_download == 0:
            console.print("[bold green]✓ All files are up to date![/bold green]")
            return

        # Execute downloading with Rich UI Progress
        with Progress(
            TextColumn("[bold blue]{task.description}"),
            BarColumn(),
            "[progress.percentage]{task.percentage:>3.0f}%",
            "•",
            DownloadColumn(),
            "•",
            TransferSpeedColumn(),
            "•",
            TimeRemainingColumn(),
            console=console
        ) as progress:
            overall_task = progress.add_task(
                f"[bold magenta]Overall Progress ({total_to_download} files)",
                total=total_to_download
            )

            for item in download_queue:
                msg = item["msg"]
                file_dest: Path = item["dest"]
                filename = item["filename"]
                msg_date: datetime = item["date"]
                file_size = item["size"] or 100

                file_task = progress.add_task(
                    f"[cyan]Downloading #{item['serial_index']:04d}: {filename[:35]}...",
                    total=file_size
                )

                def progress_callback(current, total):
                    progress.update(file_task, completed=current, total=total)

                try:
                    await self.client.download_media(
                        msg,
                        file=str(file_dest),
                        progress_callback=progress_callback
                    )

                    # Preserve Telegram upload timestamp on local filesystem
                    timestamp = msg_date.timestamp()
                    os.utime(file_dest, (timestamp, timestamp))

                    # Record state
                    downloaded_ids.add(msg.id)
                    chan_history["downloaded_ids"] = list(downloaded_ids)
                    chan_history["last_index"] = max(chan_history.get("last_index", 0), item["serial_index"])
                    self.history[channel_key] = chan_history
                    self._save_history()

                except Exception as err:
                    console.print(f"\n[red]Failed to download message #{msg.id} ({filename}): {err}[/red]")
                finally:
                    progress.remove_task(file_task)
                    progress.update(overall_task, advance=1)

        console.print(f"\n[bold green]✓ Completed downloading {total_to_download} files to {output_path.resolve()}[/bold green]")

        # Send Linux Desktop Notification if notify-send is available
        if send_notify or shutil.which("notify-send"):
            try:
                subprocess.run([
                    "notify-send",
                    "TeleMediaArchiver",
                    f"Successfully downloaded {total_to_download} files from {channel_title}!",
                    "-i", "folder-download"
                ], check=False)
            except Exception:
                pass
