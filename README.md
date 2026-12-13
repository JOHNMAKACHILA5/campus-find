# CampusFind

CampusFind is a web-based campus Lost and Found Management System that helps university students report, search for, and claim lost or found items.

## Technologies
- React.js
- JavaScript and CSS
- Python
- Django and Django REST Framework
- SQLite
- Vite

## Main Features
- Student registration and login
- Report lost and found items
- Browse, search, and filter items
- View item details
- Submit claims
- Track claim status
- Manage personally reported items

## Project Structure
- Campus/ - Django application
- findplus/ - Django configuration
- frontend/ - React frontend
- manage.py - Django management utility
- requirements.txt - Python dependencies

## Setup Instructions

1. Clone this repository.
2. Install Python dependencies using: `py -m pip install -r requirements.txt`
3. Create a `.env` file in the root folder and add your own `SECRET_KEY`.
4. Run database migrations using: `py manage.py migrate`
5. Open the frontend folder and run: `npm install`
6. Build the frontend using: `npm run build`
7. Return to the root folder and run: `py manage.py runserver`
8. Open `http://127.0.0.1:8000/` in your browser.

## Developer

John Amisi Achila

BSc Information Technology

Maseno University

## Purpose

Developed as an academic project to improve the reporting and recovery of lost property within a university environment.
