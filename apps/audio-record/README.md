# SongsLearning
Проект для изучения песен на английском. https://record.apilab.ru/intro

С помощью браузерного апи: SpeechSynthesisUtterance произносится перевод строки из песни и вариант прочтения на английском.
Затем пользователю предоставляется возможность повторить английский вариант.
И с помощью SpeechRecognition и метода Расстояния Левенштейна анализируется точность сказанного с текстом песни.

# Development
use `npm run audio-record:start` for start dev server (https://localhost/record/)
use `npm run audio-record:build` for build application (output: `dist/apps/audio-record`)
