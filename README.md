# SIPWALA Admin Panel

![React](https://img.shields.io/badge/React-19.x-61DAFB)
![Vite](https://img.shields.io/badge/Vite-6.x-646CFF)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.x-38BDF8)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E)
![License](https://img.shields.io/badge/License-MIT-yellow)

The **SIPWALA Admin Panel** is the administrative dashboard for the SIPWALA investment advisory platform. It enables administrators to efficiently manage blogs, gallery images, consultation requests, and platform content through a modern, responsive interface.

The application is built with **React**, **Vite**, and **Tailwind CSS**, and communicates with the SIPWALA Backend using REST APIs.

**Repository:** https://github.com/atharva11011/sipwala-admin

---

# 🛠 Tech Stack

| Technology      | Version           |
| --------------- | ----------------- |
| Framework       | React 19          |
| Build Tool      | Vite 6            |
| Language        | JavaScript (ES6+) |
| Styling         | Tailwind CSS      |
| Routing         | React Router DOM  |
| Package Manager | npm               |
| HTTP Client     | Fetch API / Axios |
| Linting         | ESLint            |

---

# 📁 Project Structure

```text
admin.sipwala/
│
├── public/
│   ├── images/
│   └── vite.svg
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── components.json
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package.json
├── postcss.config.js
├── server-mock.cjs
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

# 🚀 Features

* Secure Administrator Dashboard
* Blog Management
* Gallery Management
* Consultation Request Management
* Responsive Dashboard
* Modern UI Components
* API Integration
* Mobile-Friendly Design

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/atharva11011/sipwala-admin.git
cd sipwala-admin
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Configure Environment Variables

Create a `.env` file from `.env.example`.

Example:

```env
VITE_API_BASE_URL=http://localhost:4000
```

---

## 4. Start Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

# 📡 Core Modules

## Dashboard

* Overview Statistics
* Quick Navigation
* Responsive Layout

## Blog Management

* Create Blog
* Update Blog
* Delete Blog
* Publish Articles

## Consultation Management

* View Consultation Requests
* Track Customer Enquiries
* Manage Status

## Gallery Management

* Upload Images
* Edit Images
* Delete Images
* Manage Categories

## Authentication

* Admin Login
* Protected Dashboard
* Session Management

---

# 🎨 UI Features

* Fully Responsive Design
* Tailwind CSS Styling
* Reusable React Components
* Interactive Forms
* Loading States
* Toast Notifications
* Clean Dashboard Interface

---

# 🔒 Security

* Protected Routes
* Secure API Communication
* Environment Variable Configuration
* Input Validation
* Authentication Token Support

---

# ⚡ Performance

* Lightning-fast Vite Development Server
* Optimized Production Build
* Component-Based Architecture
* Efficient API Requests

---

# 📌 Scope Limitations

This Admin Panel does **not** provide:

* Public User Interface
* Investor Registration
* Mutual Fund Transactions
* Portfolio Management
* Payment Processing
* Real-Time Market Data

---

# 📦 Available Scripts

```bash
npm run dev

npm run build

npm run preview

npm run lint
```

---

# 🌐 Environment Variables

Create a `.env` file using `.env.example`.

Required variables:

```env
VITE_API_BASE_URL=
```

---

# 📱 Browser Support

* Google Chrome
* Microsoft Edge
* Mozilla Firefox
* Safari

---

# 🤝 Contributing

1. Fork the repository.

2. Create a feature branch.

```bash
git checkout -b feature/your-feature
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push the branch.

```bash
git push origin feature/your-feature
```

5. Open a Pull Request.

---

# 🔗 Related Repositories

**Backend API**

https://github.com/atharva11011/sipwala-backend

---

# 📄 License

This project is licensed under the MIT License.

---

Developed with ❤️ for **SIPWALA**
