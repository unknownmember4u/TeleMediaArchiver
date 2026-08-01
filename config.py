import os
import sys
from pathlib import Path
from dotenv import load_dotenv
from rich.console import Console
from rich.prompt import Prompt

console = Console()

class Config:
    def __init__(self, env_path: str = ".env"):
        self.env_path = Path(env_path)
        if self.env_path.exists():
            load_dotenv(dotenv_path=self.env_path)
        
        self.api_id = os.getenv("API_ID")
        self.api_hash = os.getenv("API_HASH")
        self.phone_number = os.getenv("PHONE_NUMBER", "")
        self.download_dir = os.getenv("DOWNLOAD_DIR", "./downloads")
        self.session_name = "telemedia_session"
        self.history_file = "download_history.json"

    def validate_or_prompt(self):
        """Ensures API_ID and API_HASH are present, asking interactively if needed."""
        updated = False
        if not self.api_id or not self.api_id.isdigit():
            console.print("[bold yellow]Telegram API ID is missing or invalid.[/bold yellow]")
            console.print("You can get your free API credentials from [bold cyan]https://my.telegram.org[/bold cyan]")
            self.api_id = Prompt.ask("Enter your Telegram API_ID").strip()
            updated = True

        if not self.api_hash or len(self.api_hash) < 10:
            console.print("[bold yellow]Telegram API Hash is missing or invalid.[/bold yellow]")
            self.api_hash = Prompt.ask("Enter your Telegram API_HASH").strip()
            updated = True

        if updated:
            save_env = Prompt.ask("Would you like to save these credentials to .env file?", choices=["y", "n"], default="y")
            if save_env.lower() == "y":
                self.save_to_env()

        try:
            self.api_id = int(self.api_id)
        except ValueError:
            console.print("[bold red]Error: API_ID must be a numeric integer.[/bold red]")
            sys.exit(1)

    def save_to_env(self):
        """Saves current config values to .env file."""
        content = (
            f"# Telegram API Credentials\n"
            f"API_ID={self.api_id}\n"
            f"API_HASH={self.api_hash}\n"
            f"PHONE_NUMBER={self.phone_number}\n"
            f"DOWNLOAD_DIR={self.download_dir}\n"
        )
        self.env_path.write_text(content, encoding="utf-8")
        console.print(f"[bold green]Saved credentials to {self.env_path.resolve()}[/bold green]")
