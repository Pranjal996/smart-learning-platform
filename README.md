# 🎓 Smart Learning Platform

A professional, full-stack educational ecosystem designed to bridge the gap between instructors and learners. This platform empowers teachers to create high-quality video courses while providing students with a seamless, progress-driven learning experience.

![Smart Learning Platform Banner](https://img.shields.io/badge/Status-Active-brightgreen)
![Tech Stack](https://img.shields.io/badge/Stack-MERN-blue)

---

## 🌟 Key Features

### 👨‍🏫 For Instructors
- **Course Creator**: Intuitive interface to upload videos, thumbnails, and module descriptions.
- **Assessment Builder**: Create difficulty-weighted quizzes (Easy, Medium, Hard) to test student knowledge.
- **Analytics Dashboard**: Track course performance and student engagement metrics.
- **Secure Management**: JWT-based authentication to protect intellectual property.

### 👨‍🎓 For Students
- **Smart Progress Tracking**: Real-time updates on completed modules and overall course progress.
- **Interactive Player**: Modern video interface with instant "Mark Complete" functionality.
- **Goal-Oriented Learning**: 70% passing threshold for quizzes to ensure mastery before progression.
- **Unified Dashboard**: View all enrolled courses, recent activity, and earned achievements in one place.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, Vanilla JavaScript, CSS3 (Custom Glassmorphic Design) |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Auth** | JWT (JSON Web Tokens), Bcrypt |
| **File Handling** | Multer |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/PranjalSingh-dev/smart-learning-platform.git
   cd smart-learning-platform
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_key
   ```

### Running the App

Start the production-ready server:
```bash
npm start
```
The application will be live at `http://localhost:5000`.

---

## 📁 Project Structure

```text
smart-learning-platform/
├── backend/
│   ├── controllers/    # Request logic
│   ├── middleware/     # Auth & validation
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API endpoints
│   └── server.js       # Entry point
├── frontend/
│   ├── css/            # Modern styling
│   ├── js/             # API interaction & UI logic
│   └── *.html          # Semantic HTML5 pages
├── uploads/            # Media storage (Videos/Images)
└── README.md           # Documentation
```

---

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---
*Built with ❤️ for the future of education.*
