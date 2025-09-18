# Homework App Architecture

This document outlines the architecture of the Homework App, a mobile application built with the MERN stack (MongoDB, Express, React Native, Node.js).

## High-Level Overview

The application is divided into two main parts:

1.  **Backend:** A Node.js and Express server that handles business logic, API requests, and database interactions.
2.  **Frontend:** A React Native application that provides the user interface.

The two parts are decoupled and communicate with each other via a RESTful API.

## Backend Architecture

The backend is structured in a modular way to separate concerns and make the code easier to maintain and scale.

-   **`src/`**: This directory contains all the source code for the backend application.
    -   **`api/`**: This directory contains the API-related code, including routes, controllers, and middleware.
        -   **`controllers/`**: These files contain the business logic for each API endpoint. They are responsible for processing incoming requests, interacting with the database (via models), and sending responses.
        -   **`middleware/`**: These files contain middleware functions that can be used to process requests before they reach the controllers. This is used for tasks like authentication and error handling.
        -   **`routes/`**: These files define the API routes and map them to the corresponding controller functions.
    -   **`config/`**: This directory contains the application's configuration files, including the database connection string and environment variables.
    -   **`models/`**: These files define the Mongoose schemas for the database collections. They are responsible for the structure of the data and for interacting with the MongoDB database.
    -   **`services/`**: This directory is intended for more complex business logic that might be shared across multiple controllers, such as sending emails or interacting with external services.
    -   **`server.js`**: This is the main entry point for the backend application. It sets up the Express server, connects to the database, and mounts the API routes.

## Frontend Architecture

The frontend is a React Native application, also structured for maintainability.

-   **`src/`**: This directory contains all the source code for the frontend application.
    -   **`assets/`**: This directory contains static assets like images and fonts.
    -   **`components/`**: This directory contains reusable UI components that are used across multiple screens.
    -   **`context/`**: This directory contains React Context providers, which are used for managing global state, such as user authentication.
    -   **`models/`**: These files define the data models for the frontend. They help to structure the data that is received from the backend.
    -   **`navigation/`**: This directory contains the navigation logic for the app, using React Navigation. It defines the different navigation stacks and tab navigators.
    -   **`screens/`**: This directory contains the main screens of the application. Each screen is a React component that represents a different view in the app.
    -   **`services/`**: These files contain the logic for interacting with the backend API. They use `axios` to make HTTP requests to the backend and return the data to the screens.
-   **`App.js`**: This is the main entry point for the frontend application. It sets up the navigation and context providers.

## Data Flow

1.  A user interacts with a screen in the React Native app.
2.  The screen component calls a function from a service in the `src/services/` directory.
3.  The service function makes an HTTP request to the backend API using `axios`.
4.  The backend server receives the request and a route in the `src/api/routes/` directory maps it to a controller function.
5.  The controller function processes the request, using models from the `src/models/` directory to interact with the MongoDB database.
6.  The controller sends a JSON response back to the frontend.
7.  The frontend service receives the response and returns it to the screen component.
8.  The screen component updates its state with the new data, and the UI is re-rendered to display the new information.
