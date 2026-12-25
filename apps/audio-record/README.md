# Audio Record (Songs Learning)

An app for learning English songs line by line: https://record.apilab.ru/intro

## How it works

1. Pick a song on the **Search song** page.
2. For each line, the app uses the browser `SpeechSynthesisUtterance` API to read the English line, then its Russian translation, then the English line again.
3. After a beep, you repeat the line in English. Your speech is captured with the `SpeechRecognition` API.
4. The recognized text is compared with the song line using the Levenshtein distance. If the difference is under 17% of the line length (or 2 characters for short lines), the app moves on to the next line.

You can also:

- jump to any line, or step through lines with `+` / `-`;
- say the voice command **"skip line"** instead of the lyrics to move to the next line;
- press **skip** to stop the current phrase or recording;
- turn on **Say hit percent** to hear how closely your attempt matched the line;
- turn on **Say intro** to hear the instructions on the first line.

Speech recognition requires a browser that supports the Web Speech API (for example, Chrome) and microphone access.

## Pages

| Route              | Description                            |
| ------------------ | -------------------------------------- |
| `/intro`           | How the exercise works                 |
| `/page-select`     | Song list and search (default route)   |
| `/learn/:id`       | Learning a selected song               |

## Adding songs

Songs are stored in `src/assets/songs/songs.json`, and album covers are stored in `src/assets/songs/album/`. Each song has this shape:

```json
{
  "id": 1609150579283,
  "name": "Song name",
  "artist": "Artist",
  "cover": "cover.jpg",
  "original": ["English line 1", "English line 2"],
  "translate": ["Translated line 1", "Translated line 2"]
}
```

To get a song with its translation, open its lyrics page on [amalgama-lab.com](https://www.amalgama-lab.com) and run `src/parser.js` in the browser console. The script copies the song JSON to the clipboard. Then add a `cover` field and append the song to `songs.json`.

## Development

Run these commands from the repository root:

- `npm run audio-record:start` starts the dev server at https://localhost/record/ (port 443, HTTPS).
- `npm run audio-record:build` builds the production app to `dist/apps/audio-record`, with a service worker.
- `npx nx lint audio-record` lints the app.

The app is built with Angular (standalone components, signals) and Angular Material, and it is part of the Nx monorepo.
