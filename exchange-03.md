---
id: 3
date: 2026-12-06
tool: ChatGPT
model: GPT-6.2
stage: review
---

## Prompt summary
Review the implementation and run quality checks after the student reports deployment.

## Exact prompt
сделал четвертый и пятый шаг, открыл. Что дальше?

## Complete response
Отлично. Я также проверил твой GitHub: репозиторий публичный, все четыре папки на месте, имеется три коммита.

До дедлайна осталось примерно 2 часа 55 минут.

## Шаг 6. Тестируем опубликованный сайт

Открой [свой сайт](https://assylzhan-portfolio.kesug.com/) и сделай следующие скриншоты:

Скриншоты для отчёта:
- Сайт на компьютере на английском языке (EN).
- Переключение на русский язык (RU).
- Переключение на казахский язык (KK).
- Мобильная версия сайта: нажми F12, затем Ctrl + Shift + M, обнови страницу.
- Открой сайт на телефоне и проверь переключение языков и навигацию.

Ещё попроси одного друга или одногруппника открыть сайт на телефоне, переключить языки и проверить разделы. Это обязательное требование преподавателя — ручное тестирование с участием другого человека.

Мне потом отправь скриншоты и скажи, обнаружил ли другой человек какие-нибудь ошибки.

## Шаг 7. Исправляем сайт после тестирования

Я провёл автоматические проверки и обнаружил настоящий дефект адаптивности на экране шириной 768 px. Исправил его, увеличил кнопки выбора языка для удобства на телефоне и добавил обработку случая, когда JavaScript отключён.

До исправлений: 15/16 — 1 неудачный тест
После исправлений: 18/18 — Все локальные тесты пройдены

Проверены все 8 Acceptance Criteria, 82 ключа переводов на каждом языке, навигация, размеры экрана, доступность и обработка ошибок. Сохраним результаты до и после исправления — это важно для оценки.

### 7.1. Обнови GitHub

Скачать tsis01-quality-update.zip

В архиве исправленный код, таблица тестов, результаты тестирования и AI Code Review.

Распакуй и загрузи содержимое в GitHub привычным способом: **Add file → Upload files**.

Сообщение коммита:

`fix: improve responsiveness and accessibility after testing`

### 7.2. Обнови InfinityFree

Скачать tsis01-website-update.zip

Распакуй архив и замени три файла в папке `htdocs` на хостинге. Затем открой сайт, нажми Ctrl + F5 и сделай скриншоты из шага 6 именно обновлённой версии.

## Общий прогресс

T01. Requirements & Agile plan — Готово
T02. Content, privacy & ethics — Готово
T03. Software design & UML — Готово
T04. Vibe-coded implementation — Готово
T05. Multilingual experience — Готово
T06. Testing, security & quality — В процессе
T07. AI workflow & agentic review — В процессе
T08. Deployment & reflection — В процессе

**Что мне нужно от тебя сейчас:**

- Обнови GitHub и InfinityFree.
- Проверь сайт и отправь скриншоты.
- Получи отзыв от одного другого человека.
- Подтверди, что согласен с исправлениями сайта и решением не добавлять авторизацию.

Локальные тесты успешно пройдены, но опубликованную версию я самостоятельно проверить не смог из-за ограничения доступа к хостингу. Не будем записывать непроведённые проверки как успешные.

Дальше останется оформить AI Evidence, отчёт, презентацию, финальный тег и отправить Microsoft Forms.

## Output used
Quality patch, test runner/logs, traceability and AI review table.

## Problems found
Initial tablet overflow (768px KK: scroll width 917px); live host could not be independently accessed by AI.

## Changes made
Three suggestions implemented; local checks separated from hosted evidence. No unnecessary backend added.

## Verification sources
docs/05_ai_review.md; docs/evidence/local-tests/before-fix.txt; docs/evidence/local-tests/results.txt; tests T-10, T-17, T-18
