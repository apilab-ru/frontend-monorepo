# SongsLearning
Проект для изучения песен на английском. https://record.apilab.ru/intro

С помощью браузерного апи: SpeechSynthesisUtterance произносится перевод строки из песни и вариант прочтения на английском.
Затем пользователю предоставляется возможность повторить английский вариант.
И с помощью SpeechRecognition и метода Расстояния Левенштейна анализируется точность сказанного с текстом песни.

# Development
use `npx nx serve audio-record` for start dev server
use `npx nx build audio-record` for build application
