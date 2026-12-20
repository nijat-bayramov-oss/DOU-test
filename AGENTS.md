# DOU-test — контрольный срез

## Что это
Одностраничный сайт тестирования. Один файл index.html: HTML, CSS, JS внутри,
без сборки и npm. Firebase Spark (бесплатно), проект dou-prokuratura.
Репозиторий nijat-bayramov-oss/DOU-test, ветка main, публикация — GitHub Pages.

## Нельзя
- Менять дизайн, шкалу оценок, банк вопросов без явной просьбы.
- Добавлять зависимости, кроме Firebase SDK с gstatic.
- Добавлять функции, которых нет в задаче. Спорное — спросить.
- Класть correctText и explanation в index.html, config/questions и submissions.
- Добавлять водяной знак, поиск по ФИО, доступ к чужим результатам.

## Сценарии
Студент — телефон 390×844. Преподаватель — ПК.

## Проверка
node tools/check.js
node tools/checkq2.js
Открыть index.html, консоль браузера без ошибок.

## Публикация
git add -A; git commit -m "..."; git push origin main
GitHub Pages собирается сам. При "Deployment cancelled" повторить пуш.

## Документы
docs/spec.md — полное ТЗ, читать перед крупными правками.
docs/firestore.rules — правила для консоли Firebase.
