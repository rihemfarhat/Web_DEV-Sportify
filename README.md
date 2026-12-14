# Sportify

Sportify is a web application focused on fitness, nutrition, and well-being. It brings together workout programs, nutrition guidance, a sports shop, and dedicated spaces for users and coaches.

## Features

### Workouts

- Explore workouts by goal, including strength training, cardio, weight loss, mobility, and core training.
- Browse workout pages and view details about exercises and equipment.
- Take a questionnaire to define training goals.
- Access workout videos shared by coaches.

### Nutrition and well-being

- Explore nutrition tips and content.
- Take a nutrition quiz and browse diet ideas and healthy recipes.
- View nutritionist profiles and access the consultation booking flow.
- Read fitness and well-being news.

### Shop

- Browse products, equipment, and accessories, with dedicated detail pages.
- Add items to and view the shopping cart.
- Access payment and order confirmation pages.

### User accounts and coach area

- Create a user account and sign in.
- View a user profile page.
- Create a coach account, submit coach information, and access a dedicated dashboard.

Features that use accounts, content, products, orders, or videos rely on the Express API and MongoDB.

## Prerequisites

- Node.js and npm
- MongoDB Community Server running locally, or a MongoDB Atlas database

## Installation

Clone the repository and install the frontend and backend dependencies:

```bash
git clone https://github.com/rihemfarhat/P2M_Sportify_WebProject.git
cd P2M_Sportify_WebProject
npm install
cd backend
npm install
```

## MongoDB configuration

From the project root, create `backend/.env` from the example file:

```powershell
Copy-Item backend/.env.example backend/.env
```

The example uses `mongodb://127.0.0.1:27017` for a local database. MongoDB Community Server must be running. For MongoDB Atlas, replace both MongoDB connection strings in `backend/.env` with your database connection strings. Keep this file private and never publish its credentials.

## Run the application

Open two terminals in VS Code, both at the project root.

In the first terminal, start the backend:

```powershell
cd backend
node server.js
```

The API runs at `http://localhost:5000`.

In the second terminal, start the frontend:

```powershell
npm start
```

The frontend runs at `http://localhost:3000` and communicates with the API on port `5000`.

## Available scripts

From the project root:

```bash
npm start       # Start the frontend in development mode
npm run build   # Build the frontend for production
npm test        # Run the Create React App test runner
```

From `backend/`, start the server with `node server.js`.

## Project structure

```text
src/       React application, pages, components, and styles
public/    Public frontend files
backend/   Express API, routes, controllers, and MongoDB models
```

Files uploaded to `backend/uploads/` are served by the API. Local data and uploaded files are not automatically deployed with the frontend.
