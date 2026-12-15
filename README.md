# Personal Dashboard

## Project Overview
This project builds upon Project 3 by replacing the mock API with a real Express.js back-end. The dashboard allows users to update their profile, customize colors, manage tasks, and view or add users through a REST API.

## Features
- Personal profile and color customization
- Interactive to-do list
- User directory
- GET and POST API endpoints
- Search users by name, email, or city
- Dynamic user counter
- Loading messages and error handling
- Responsive design

## Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- GitHub
- Render

## API Endpoints
- GET /api/items: Retrieves the list of users.
- POST /api/items: Adds a new user.

## Running Locally
1. Open the project folder in VS Code.
2. Run npm install.
3. Run npm start.
4. Open http://localhost:3000 in a browser.

## Deployment Steps
1. Upload the project files to GitHub.
2. Create a new Web Service on Render.
3. Connect the GitHub repository.
4. Select Node as the runtime.
5. Set the build command to npm install.
6. Set the start command to npm run start.
7. Select the free instance type.
8. Deploy the application.

## Environment Variables
The application uses process.env to access environment variables.

APP_NAME is configured in Render with the value Personal Dashboard. After redeployment, the dashboard heading changes from Dashboard to Personal Dashboard.

## Live Application
https://final-project-jh.onrender.com

## Developer
Jamir Hodges