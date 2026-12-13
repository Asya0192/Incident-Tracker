# Incident Tracker

Веб-приложение для регистрации и отслеживания инцидентов на предприятии. 
Сотрудники могут создавать инциденты, а администраторы — управлять ими и менять статус.

## Стек технологий
* **Фронтенд:** React (Vite), React Router, чистый CSS.
* **Бэкенд:** Node.js, Express.
* **База данных:** MySQL (через Laragon).

## Как запустить проект на компьютере

### Что нужно установить:
1. **Node.js** (скачать с официального сайта, версия LTS).
2. **Laragon** (для запуска MySQL) — скачать с официального сайта.
3. **VS Code** (редактор кода, опционально).

### Шаг 1: Настройка базы данных
1. Запустите Laragon и нажмите **«Start All»** (должны загореться зеленые индикаторы).
2. Откройте **HeidiSQL** (кнопка «База данных» в Laragon).
3. Создайте базу данных с именем **`incident_tracker`**.
4. В этой базе выполните следующий SQL-код (создание таблиц):

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('employee', 'admin') NOT NULL
);

CREATE TABLE incidents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('new', 'in_progress', 'closed') DEFAULT 'new',
    priority ENUM('low', 'medium', 'high') DEFAULT 'low',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    incident_id INT,
    user_id INT,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (incident_id) REFERENCES incidents(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
Шаг 2: Запуск бэкенда (Сервер)
Откройте терминал в корневой папке проекта.

Перейдите в папку server:

cd server
Установите зависимости:

npm install
Запустите сервер:

node index.js
(Вы должны увидеть сообщение ✅ Подключение к MySQL успешно! и 🚀 Сервер запущен на http://localhost:5000). Оставьте этот терминал открытым.

Шаг 3: Запуск фронтенда (Сайт)
Откройте второй терминал в корневой папке проекта.

Установите зависимости:

npm install
Запустите проект:

npm run dev
Откройте в браузере адрес: http://localhost:5173

Тестовые аккаунты
Для проверки работы приложения вы можете использовать следующие данные:

Администратор (может менять статус инцидентов):

Email: admin@example.com
Пароль: 123

Сотрудник (может создавать и просматривать инциденты):

Email: ivan@test.com
Пароль: 123

(Также вы можете зарегистрировать нового пользователя через форму регистрации).

Основные действия, которые можно выполнить в браузере: 
Регистрация: Создать нового пользователя (сотрудника или администратора).
Вход в систему: Авторизоваться под тестовым аккаунтом или новым пользователем.
Создать инцидент: Нажать «+ Создать инцидент», заполнить поля и сохранить. Инцидент запишется в базу данных.
Просмотр списка: Увидеть все созданные инциденты с их статусами и приоритетами.
Смена статуса (Админ): Зайти под аккаунтом администратора и изменить статус инцидента через выпадающий список.
Фильтрация и поиск: Найти инцидент по названию/описанию или отфильтровать по статусу.
Выйти из системы: Нажать кнопку «Выйти» в шапке.