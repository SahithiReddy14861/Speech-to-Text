# 🎙️ Speech to Text

A simple, browser-based Speech-to-Text converter built with **HTML, CSS, and JavaScript**. It uses the browser's built-in **Web Speech API** to transcribe live speech into text — no backend, no build tools, no dependencies.

## Features

- 🌐 **Multi-language recognition** — supports 12 languages including English (US/UK), Spanish, French, German, Italian, Portuguese, Russian, Japanese, Korean, Chinese, Hindi, and Arabic
- ⏺️ **One-click recording** — start/stop transcription with a single button
- 🔊 **Live status feedback** — animated sound-wave indicator while recording
- 📝 **Real-time transcript** — spoken words appear instantly in a text area
- 💾 **Download transcript** — save your transcribed text as a file
- 🗑️ **Clear transcript** — reset the text area in one click

## Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (Poppins font via Google Fonts) |
| Logic | Vanilla JavaScript — Web Speech API (`SpeechRecognition`) |

## How It Works

1. Select your preferred language from the dropdown.
2. Click the record button to start listening.
3. Speak — your words are transcribed live into the text area.
4. Click **Download Text** to save the transcript, or **Clear Text** to start over.

## Getting Started

No installation needed — it's a static site.

```bash
git clone https://github.com/SahithiReddy14861/Speech-to-Text.git
cd Speech-to-Text
```

Then simply open `index.html` in a supported browser (or use a live server extension in VS Code).

## Browser Support

This app relies on the Web Speech API, which currently works best in **Chromium-based browsers** (Chrome, Edge). It may not function in Firefox or Safari due to limited/no support for `SpeechRecognition`.

> ⚠️ Speech recognition requires microphone access and an active internet connection (recognition is processed via a web service in most browsers).

## Project Structure

```
Speech-to-Text/
├── index.html   # App structure and UI
├── style.css    # Styling
└── script.js    # Speech recognition logic
```

## Future Improvements

- [ ] Add microphone permission error handling with user-friendly messages
- [ ] Add pause/resume functionality
- [ ] Add copy-to-clipboard button
- [ ] Deploy live demo (GitHub Pages) and link it here

## License

This project is open source and available for personal or educational use.
