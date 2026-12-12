# Incident Tracker

Веб-приложение для регистрации и отслеживания инцидентов на предприятии. 
Сотрудники могут добавлять новые инциденты, а администраторы — просматривать их, менять статус и приоритет.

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

bash
cd server
Установите зависимости:

bash
npm install
Запустите сервер:

bash
node index.js
(Вы должны увидеть сообщение Подключение к MySQL успешно! и Сервер запущен на http://localhost:5000). Оставьте этот терминал открытым.

Шаг 3: Запуск фронтенда (Сайт)
Откройте второй терминал в корневой папке проекта.

Установите зависимости:

bash
npm install
Запустите проект:

bash
npm run dev
Откройте в браузере адрес: http://localhost:5173/

Тестовый аккаунт
Для входа в систему используйте:

Email: admin@example.com

Пароль: 123

Демонстрационные данные
При первом запуске база данных пуста. Чтобы проверить работу, зайдите под тестовым аккаунтом и создайте новый инцидент через кнопку «+ Создать инцидент». Он сохранится в базе данных, и после обновления страницы останется на месте.

Основные действия, которые можно выполнить в браузере
Войти в систему (по тестовому аккаунту).

Создать новый инцидент (кнопка «+ Создать инцидент»).

Просмотреть список инцидентов.

Отфильтровать инциденты по статусу с помощью выпадающего списка.

Найти инцидент по названию или описанию через строку поиска.

Выйти из системы (кнопка «Выйти» в шапке).