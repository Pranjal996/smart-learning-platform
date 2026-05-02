# Smart Learning Platform 

A full-stack, modern educational platform enabling instructors to publish video courses and students to track their learning progress seamlessly. 

## Tech Stack
- **Frontend**: HTML5, Vanilla JavaScript, Custom CSS. No external frameworks.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **Authentication**: JWT (JSON Web Tokens).

## Getting Started

### Prerequisites
- Node.js (v18+)
- Local MongoDB installed and running on default port (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas URI.

### Installation

1. Clone or navigate to the project root directory.
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Environmental variables are already configured in `.env` (PORT, MONGODB_URI, JWT_SECRET).

### Running the Application

1. Start the server (this will run the backend and statically serve the frontend and uploads):
   ```bash
   node backend/server.js
   ```
2. Open your web browser and navigate to: [http://localhost:5000](http://localhost:5000)

### Testing the End-to-End Flow

1. Go to `http://localhost:5000` and click "Join for Free".
2. **Create a Teacher Account** (Select the "Teach" option).
3. On the **Teacher Dashboard**, click "Create Course".
4. Fill out the course details, upload a thumbnail (.jpg/.png), add a module, and upload a video file (.mp4). Click Publish.
5. Log out.
6. **Create a Student Account** (Select the "Learn" option).
7. Go to "Explore Courses", find the course recently published, and click "View Course".
8. In the **Course Player**, the video will play. Click "Mark Complete".
9. Go to your **Student Dashboard** to see your progress instantly update.
10. Navigate to **Analytics** to view account-wide stats.

## Architecture

- **`backend/`**: Contains the Express server, Mongoose models, REST controllers, and JWT auth middleware.
- **`frontend/`**: Contains all static HTML, global CSS system, and unified API fetch logic (`js/api.js`).
- **`uploads/`**: Temporarily stores user-uploaded thumbnails and videos.


