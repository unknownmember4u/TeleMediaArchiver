# 🚀 TeleMediaArchiver

> **Download all PDFs and Videos from any Telegram channel in single-click, strict chronological order with original upload timestamps.**

Tailored for **Arch Linux (Hyprland / Wayland / X11)**, **TeleMediaArchiver** uses Telegram's MTProto API (via Telethon) to scan and download channel media from oldest to newest.

---

## 🌟 Key Features

- 📜 **Strict Chronological Order**: Processes messages from oldest to newest (`reverse=True`).
- 🔢 **Sequential Serial Numbering**: Prefixes filenames (`0001_`, `0002_`, ...) to preserve channel sequence on disk regardless of file size.
- 🕒 **Original Upload Timestamps**: Preserves exact upload time on local files (`os.utime`).
- 📂 **Smart Media Filter**: Scans for `.pdf` documents and video files (`.mp4`, `.mkv`, `.avi`, `.mov`, etc.).
- 🔄 **Resumable Downloads**: Saves state to `download_history.json`. Interrupt and resume without duplicate downloads or lost sequence index.
- 🔔 **Linux Desktop Notifications**: Integrates with `notify-send` for native Hyprland/Wayland notifications when downloads complete.
- 🎨 **Rich Terminal UI**: Live download speeds, transfer bars, and ETA indicators.

---

## 🛠️ Installation on Arch Linux

### 1. Prerequisites
Ensure Python 3 and `pip` (or `venv`) are installed on Arch Linux:
```bash
sudo pacman -S python python-pip libnotify
```

### 2. Clone and Setup Virtual Environment
```bash
git clone https://github.com/unknownmember4u/TeleMediaArchiver.git
cd TeleMediaArchiver

# Create and activate Python virtual environment
python -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

---

## 🔑 Getting Telegram API Credentials (Free)

1. Go to [https://my.telegram.org](https://my.telegram.org) and log in with your Telegram phone number.
2. Click on **API Development Tools**.
3. Create a new application (e.g. App title: `TeleMediaArchiver`, Short name: `telearchiver`).
4. Copy your **`api_id`** (integer) and **`api_hash`** (string).

Create a `.env` file from the provided template:
```bash
cp .env.example .env
```
Edit `.env` using your text editor (e.g. `nano .env` or `nvim .env`):
```env
API_ID=12345678
API_HASH=your_api_hash_here
PHONE_NUMBER=+1234567890
DOWNLOAD_DIR=./downloads
```

---

## 📖 Usage Examples

### 1. Interactive Mode
Simply run `main.py` without arguments, and it will prompt you for credentials (if missing) and channel link:
```bash
python main.py
```

### 2. Command Line Arguments
Download all PDFs and Videos from a public channel:
```bash
python main.py -c @channelusername -o ~/Videos/TelegramArchive
```

Download only PDFs from a channel:
```bash
python main.py -c https://t.me/channelusername --pdfs-only
```

Download only Videos with desktop notification on completion:
```bash
python main.py -c @channelusername --videos-only --notify
```

Limit scan to the first 50 media items:
```bash
python main.py -c @channelusername --limit 50
```

---

## 📁 Output Filename Format

Downloaded files are formatted as:
```
0001_20260801_103000_original_filename.pdf
0002_20260801_104522_course_video.mp4
0003_20260801_111005_lecture_notes.pdf
```

---

## 📄 License

MIT License. Free for personal and open-source use.
