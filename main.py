import argparse
import asyncio
import sys
from pathlib import Path

from rich.console import Console
from rich.panel import Panel
from rich.prompt import Prompt

from config import Config
from downloader import MediaDownloader

console = Console()

def print_banner():
    banner_text = (
        "[bold cyan]TeleMediaArchiver[/bold cyan] - [dim]Telegram Sequential PDF & Video Downloader[/dim]\n"
        "[bold green]Arch Linux / Hyprland Optimized[/bold green]"
    )
    console.print(Panel(banner_text, expand=False))

def parse_args():
    parser = argparse.ArgumentParser(
        description="Download PDFs and videos from a Telegram channel in exact chronological upload order with timestamps."
    )
    parser.add_argument(
        "-c", "--channel",
        type=str,
        help="Target Telegram channel username (e.g. @mychannel), channel link (https://t.me/mychannel), or private channel ID."
    )
    parser.add_argument(
        "-o", "--output",
        type=str,
        default="./downloads",
        help="Output directory for downloaded media files (default: ./downloads)."
    )
    parser.add_argument(
        "--pdfs-only",
        action="store_true",
        help="Download only PDF documents."
    )
    parser.add_argument(
        "--videos-only",
        action="store_true",
        help="Download only Video files."
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=None,
        help="Maximum number of messages to scan from channel (default: scan all)."
    )
    parser.add_argument(
        "--notify",
        action="store_true",
        help="Send Linux desktop notification via notify-send when completed."
    )
    parser.add_argument(
        "--env",
        type=str,
        default=".env",
        help="Path to .env configuration file (default: .env)."
    )
    return parser.parse_args()

async def main():
    print_banner()
    args = parse_args()

    # Load configuration
    cfg = Config(env_path=args.env)
    cfg.validate_or_prompt()

    # Determine channel target
    channel_target = args.channel
    if not channel_target:
        channel_target = Prompt.ask("\n[bold yellow]Enter Telegram Channel Username or Link[/bold yellow]").strip()

    if not channel_target:
        console.print("[bold red]Error: Channel target cannot be empty.[/bold red]")
        sys.exit(1)

    # Determine media filter settings
    filter_pdf = True
    filter_video = True
    if args.pdfs_only and not args.videos_only:
        filter_video = False
        console.print("[bold cyan]Filtering for PDF files ONLY.[/bold cyan]")
    elif args.videos_only and not args.pdfs_only:
        filter_pdf = False
        console.print("[bold cyan]Filtering for Video files ONLY.[/bold cyan]")

    downloader = MediaDownloader(cfg)

    try:
        await downloader.start()
        await downloader.download_channel(
            channel_input=channel_target,
            output_dir=args.output,
            filter_pdf=filter_pdf,
            filter_video=filter_video,
            limit=args.limit,
            send_notify=args.notify
        )
    except KeyboardInterrupt:
        console.print("\n[bold yellow]Process cancelled by user.[/bold yellow]")
    except Exception as e:
        console.print(f"\n[bold red]An error occurred: {e}[/bold red]")
    finally:
        await downloader.client.disconnect()

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        sys.exit(0)
