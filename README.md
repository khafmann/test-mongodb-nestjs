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

## MongoDB запросы

```js
// 1. Найти всех пользователей из Астаны
db.users.find({ city: "Astana" })

// 2. Найти пользователей старше 28 лет
db.users.find({ age: { $gt: 28 } })

// 3. Отсортировать пользователей по зарплате (по возрастанию)
db.users.find().sort({ salary: 1 })

// 4. Найти пользователей с зарплатой больше 1500
db.users.find({ salary: { $gt: 1500 } })

// Aggregations

// 5. Средняя зарплата
db.users.aggregate([
  { $group: { _id: null, avgSalary: { $avg: "$salary" } } }
])

// 6. Количество пользователей по городам
db.users.aggregate([
  { $group: { _id: "$city", count: { $sum: 1 } } }
])

// 7. Максимальная и минимальная зарплата
db.users.aggregate([
  { $group: { _id: null, maxSalary: { $max: "$salary" }, minSalary: { $min: "$salary" } } }
])
```

## Скриншоты выполнения

### Системная информация

![Системная информация](Test-task-mongo/0-system-info.png)

### MongoDB — коллекция пользователей

![Все пользователи](Test-task-mongo/1-users-mongo.png)

### MongoDB — запросы

| Описание | Скриншот |
|----------|----------|
| Пользователи из города (by-city) | ![by-city](Test-task-mongo/2-city-mongo.png) |
| Пользователи старше N лет (older-than) | ![older-than](Test-task-mongo/3-age-mongo.png) |
| Сортировка по зарплате (sorted-by-salary) | ![sorted-by-salary](Test-task-mongo/4-sort-mongo.png) |
| Зарплата выше порога (salary-greater-than) | ![salary-greater-than](Test-task-mongo/5-greater-mongo.png) |

### MongoDB — агрегации

| Описание | Скриншот |
|----------|----------|
| Средняя зарплата (avg-salary) | ![avg-salary](Test-task-mongo/6-avg-mongo.png) |
| Кол-во пользователей по городам (count-by-city) | ![count-by-city](Test-task-mongo/7-city-count-mongo.png) |
| Мин/Макс зарплата (salary-range) | ![salary-range](Test-task-mongo/8-minmax-mongo.png) |

### Postman — API эндпоинты

| Эндпоинт | Скриншот |
|----------|----------|
| `GET /users/by-city` | ![by-city](Test-task-mongo/9-city-postman.png) |
| `GET /users/older-than` | ![older-than](Test-task-mongo/10-age-postman.png) |
| `GET /users/sorted-by-salary` | ![sorted-by-salary](Test-task-mongo/11-sort-postman.png) |
| `GET /users/salary-greater-than` | ![salary-greater-than](Test-task-mongo/12-greater-postman.png) |
| `GET /users/stats/avg-salary` | ![avg-salary](Test-task-mongo/13-avg-postman.png) |
| `GET /users/stats/count-by-city` | ![count-by-city](Test-task-mongo/14-city-count-postman.png) |
| `GET /users/stats/salary-range` | ![salary-range](Test-task-mongo/15-minmax-postman.png) |