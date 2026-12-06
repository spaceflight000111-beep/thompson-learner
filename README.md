# Thompson Learner

A small language-learning web prototype for Russian speakers. It includes English, Mandarin Chinese, Spanish, German, French, Korean, Japanese, Uzbek, Turkish, and Arabic. Non-Chinese courses offer Beginner through Upper-Intermediate; Mandarin offers HSK 1 through HSK 6.

The interface uses a red, cream, and ink palette inspired by [Thompson's official website](https://thompson.uz/ru), and displays its official logo. The logo requires an internet connection. Thompson Learner is an independent prototype, not an official Thompson service.

Speech synthesis uses the English voices installed in the browser or operating system; install an English voice for natural pronunciation.

## Run

Open `index.html` in a modern browser. No build step or dependencies are required. Progress is saved in that browser's local storage.

## Included

- Ten language options, five CEFR-style levels for non-Chinese languages, and six HSK levels for Mandarin
- Twelve progressive lessons per course, filterable by vocabulary, phrases, listening, reading, and writing
- Level-specific vocabulary and exercise difficulty, including HSK 1–6
- Mandarin Hanzi selection exercises with pinyin hints instead of typing
- Topic-based English conversation practice with typed replies, browser speech recognition, and speech synthesis with selectable English voices, adjustable speed, and auto-play
- A rotating English phrase of the day with a translation, usage tip, and listen button
- A daily vocabulary question for the selected language and level, with a one-time 5 XP reward
- A live course progress bar and a continue button that takes you to the next unlocked lesson
- Switchable light and dark themes, saved in the browser, with animated, rotating snowflakes in winter (December–February)
- Conversation practice has a scripted mode and can connect to a generative AI service through a separately deployed Cloudflare Worker
- XP, a daily streak, hearts, lesson unlocks, and per-course progress
- A saved vocabulary list and progress profile
- Responsive layout for desktop and mobile

The public GitHub Pages site does not provide a backend. The AI trainer stays in scripted mode until its Worker is deployed, its API key is configured as a server secret, and `ai-config.js` is pointed to the Worker. See `ai-worker/README.md`. This prototype has no account system or cross-device progress sync.
