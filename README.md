# Монорепа полезных приложений и утилит

✨ **Использует [Nx](https://nx.dev)** ✨

## Development server

Для запуска использовать `nx serve --project` 

## Приложения
| Проект          | Описание         | Демо                                                             | Директория                                |
|-----------------|------------------|------------------------------------------------------------------|-------------------------------------------|
| json-editor     | Редактор JSON    | [json.apilab.ru](https://json.apilab.ru/)                        | [json-editor](./apps/json-editor)         |
| time            | Time recording   | [time.apilab.ru](https://time.apilab.ru/)                        | [time](./apps/time)                       |
| worklog-analyze | Анализ ворклогов | [worklog-analyze.apilab.ru](https://worklog-analyze.apilab.ru/)  | [worklog-analyze](./apps/worklog-analyze) |
| audio-record    | Изучение песен на английском | [record.apilab.ru](https://record.apilab.ru/intro) | [audio-record](./apps/audio-record) |

## Библиотеки
| Проект | Описание                                                  |
|--------|-----------------------------------------------------------|
| store  | Интеграция с indexDB, реализация стора и прочее для стора |

## Установка
npm ci

## Understand this workspace

Run `nx graph` to see a diagram of the dependencies of the projects.

