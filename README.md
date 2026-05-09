# test-mongodb-nestjs

Краткое описание выполнения задания:

Задание выполнено на Fedora 43 (аналогичный Linux дистрибутив).

## Шаги установки Docker

1. Docker был предустановлен (версия 29.4.0)
2. Запущен сервис: `sudo systemctl enable --now docker`
3. Проверка: `sudo docker run hello-world`

## Запуск MongoDB контейнера

1. Запуск контейнера с автоперезапуском:
   ```bash
   docker run -d -p 27017:27017 --name mongodb --restart always mongo
   ```
2. Проверка: `docker ps`
3. MongoDB доступна на порту 27017
4. Подключение через Studio 3T: localhost:27017

## NestJS

1. Установлен NestJS CLI: `npm i -g @nestjs/cli`
2. Создан проект: `nest new mongo-api`
3. Установлены зависимости: `npm install @nestjs/mongoose mongoose`
4. Сгенерированы модуль, сервис и контроллер для users
5. Создана схема пользователя (user.schema.ts) с полями:
   name, age, city, profession, salary
6. Созданы DTO для валидации каждого запроса:
   - `FilterByCityDto` — валидация параметра city
   - `FilterByAgeDto` — валидация параметра age с преобразованием в число
   - `FilterBySalaryDto` — валидация параметра salary с преобразованием в число
   - `SortBySalaryDto` — валидация порядка сортировки (asc/desc)
7. Реализованы следующие API эндпоинты:
   - `GET /users/by-city?city=Astana` — пользователи по городу
   - `GET /users/older-than?age=28` — пользователи старше указанного возраста
   - `GET /users/sorted-by-salary?order=asc` — сортировка по зарплате
   - `GET /users/salary-greater-than?salary=1500` — пользователи с зарплатой выше указанной
   - `GET /users/stats/avg-salary` — средняя зарплата
   - `GET /users/stats/count-by-city` — количество пользователей по городам
   - `GET /users/stats/salary-range` — минимальная и максимальная зарплата
8. Результаты проверены через Postman