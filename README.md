# Shortcut Key Saver

A full-stack CRUD application for managing keyboard shortcuts. Users can create, read, update, and delete keyboard shortcuts with descriptions.

## Features

- Create new keyboard shortcuts with descriptions
- View all saved shortcuts
- Edit existing shortcuts
- Delete shortcuts with confirmation
- Responsive design that works on desktop and mobile
- Form validation on both frontend and backend
- RESTful API with proper HTTP status codes

## Tech Stack

- **Frontend**: React, Vite
- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Styling**: CSS

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or cloud instance)
- npm or yarn

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the backend directory with the following content:
   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   ```
   
   Replace `your_mongodb_connection_string` with your actual MongoDB connection string.
   For local development, you can use: `mongodb://localhost:27017/shortcutdb`

4. Start the backend server:
   ```
   npm run dev
   ```
   
   The backend server will run on http://localhost:5000

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the frontend development server:
   ```
   npm run dev
   ```
   
   The frontend will run on http://localhost:3000

## API Endpoints

- `GET /api/shortcuts` - Get all shortcuts
- `GET /api/shortcuts/:id` - Get a single shortcut by ID
- `POST /api/shortcuts` - Create a new shortcut
- `PUT /api/shortcuts/:id` - Update an existing shortcut
- `DELETE /api/shortcuts/:id` - Delete a shortcut

## Project Structure

```
shortcut-key-saver/
├── backend/
│   ├── models/
│   │   └── Shortcut.js
│   ├── routes/
│   │   └── shortcuts.js
│   ├── .env
│   ├── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ShortcutForm.jsx
    │   │   ├── ShortcutList.jsx
    │   │   └── ShortcutItem.jsx
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Usage

1. Open your browser and go to http://localhost:3000
2. Use the form at the top to add new shortcuts
3. View all shortcuts in the list below the form
4. Edit or delete shortcuts using the buttons next to each item

## License

This project is open source and available under the MIT License.