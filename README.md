# Turing Assignment

## Overview
This project is divided into two main parts:
- **Backend**: Contains the server-side code.
- **Frontend**: Contains the client-side code built with React and Vite.

## Folder Structure
```
backend/
    package.json
    server.js
frontend/
    eslint.config.js
    index.html
    package.json
    postcss.config.cjs
    README.md
    tailwind.config.js
    vite.config.js
    public/
        favicon.svg
        icons.svg
    src/
        App.css
        App.jsx
        index.css
        main.jsx
        api/
            axiosInstance.js
        assets/
            hero.png
            react.svg
            vite.svg
        components/
            ErrorMessage.jsx
            MilestoneForm.jsx
            MilestoneList.jsx
        pages/
            Dashboard.jsx
        redux/
            milestoneSlice.js
            store.js
```

## Prerequisites
- Node.js (v16 or higher)
- npm or yarn

## Setup

### Backend
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```

### Frontend
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Features
- **Milestone Management**: Add and view milestones.
- **Validation**: Form validation for milestone creation.
- **Error Handling**: Displays API errors in the UI.

## Technologies Used
- **Frontend**: React, Vite, Tailwind CSS
- **Backend**: Node.js, Express
- **State Management**: Redux Toolkit


