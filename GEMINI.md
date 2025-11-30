# Project Overview

This is a travel booking application built with Next.js and TypeScript. It allows users to explore destinations, find hotels, and search for flights. The application fetches data from various sources, including the Wikivoyage API for destination information and a third-party Hotel API. Flight data is currently served from a sample dataset within the pr
## Key Technologiesoject.


- **Framework:** Next.js (with React)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **APIs:**
  - Wikivoyage API (for destinations)
  - Hotel API (for hotels)
  - Internal API (for flights)

## Project Structure

- `app/`: Contains the main application pages, layouts, and routes. The core of the user-facing content resides here.
- `components/`: Houses reusable React components used throughout the application, such as cards, modals, and UI elements.
- `lib/`: Includes modules for interacting with external and internal APIs. This is where the logic for fetching data from Wikivoyage and the Hotel API is located.
- `pages/api/`: Defines the application's API endpoints. The flight search functionality is implemented here.
- `public/`: Stores static assets like images and icons.
- `types/`: Contains TypeScript type definitions for data structures used in the application, such as `Destination` and `Hotel`.
- `utils/`: Holds utility functions and helpers, such as the `airportCodes.ts` file.

## Building and Running

To get the application up and running, follow these steps:

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   This will start the application on [http://localhost:3000](http://localhost:3000).

3. **Build for Production:**
   ```bash
   npm run build
   ```
   This command creates an optimized production build of the application.

4. **Start the Production Server:**
   ```bash
   npm run start
   ```
   This will serve the production build.

## Development Conventions

- **TypeScript:** The project is written in TypeScript, and all new code should include type definitions to maintain consistency.
- **Styling:** Tailwind CSS is used for styling. Utility-first classes are preferred, and custom styles should be added to `app/globals.css` only when necessary.
- **Components:** Create reusable components in the `components/` directory and keep them modular and well-documented.
- **API Logic:** All logic for fetching data from external services should be placed in the `lib/` directory to separate concerns.
- **Code Formatting:** The project follows standard TypeScript and React formatting conventions. It is recommended to use a code formatter like Prettier to ensure consistency.

---

<br>

### **PRD: User Authentication System**

**1. Overview**

This document outlines the requirements for implementing a user authentication system (Login and Sign Up). This is a critical feature that will enable personalized user experiences, such as saving preferences and managing bookings.

**2. Goals**

*   Allow new users to create an account securely.
*   Allow existing users to log in and access their profile.
*   Provide a mechanism for users to log out.
*   Ensure user data, especially passwords, is stored securely.
*   Lay the foundation for future personalized features and a user dashboard.

**3. User Stories**

*   **As a new user,** I want to be able to create an account using my email and a password so that I can access personalized features.
*   **As an existing user,** I want to be able to log in with my email and password so that I can access my account and bookings.
*   **As a logged-in user,** I want to be able to log out of my account to ensure my session is closed.
*   **As a user,** I want to see clear error messages if I enter incorrect information during login or sign up.
*   **As a user,** I want to know that my password is being handled and stored securely.

**4. Functional Requirements**

*   **Sign Up Page (`/signup`)**
    *   **Fields:**
        *   Full Name
        *   Email Address
        *   Password (input type `password`)
        *   Confirm Password (input type `password`)
    *   **Validation:**
        *   All fields are mandatory.
        *   Email must be in a valid format (e.g., `user@example.com`).
        *   Password must be at least 8 characters long.
        *   "Password" and "Confirm Password" fields must match.
    *   **Actions:**
        *   Upon successful registration, a new user record is created in the database.
        *   The user is automatically logged in and redirected to the homepage or a new dashboard page.
    *   **API Endpoint:** A new API route (e.g., `/api/auth/signup`) will be created to handle the registration logic.

*   **Login Page (`/login`)**
    *   **Fields:**
        *   Email Address
        *   Password (input type `password`)
    *   **Validation:**
        *   All fields are mandatory.
    *   **Actions:**
        *   Upon successful login, the user is redirected to the homepage or their dashboard.
        *   If login fails (invalid credentials), a clear error message is displayed on the page.
    *   **API Endpoint:** A new API route (e.g., `/api/auth/login`) will be created to handle the authentication logic.

*   **Logout Functionality**
    *   A "Logout" button should be visible in the header when a user is logged in.
    *   Clicking "Logout" will terminate the user's session and redirect them to the homepage.
    *   **API Endpoint:** An API route (e.g., `/api/auth/logout`) will handle session termination.

*   **Session Management**
    *   A secure, server-side session management system will be implemented.
    *   Using HTTP-only cookies to store a session identifier is recommended to prevent XSS attacks from accessing the session token.

*   **Password Security**
    *   All user passwords must be securely hashed (e.g., using `bcrypt`) before being stored in the database. Passwords must never be stored in plain text.

**5. Non-Functional Requirements**

*   **Security:** All pages handling authentication (login, signup) must be served over HTTPS in production. The system should be protected against common attacks like Cross-Site Request Forgery (CSRF).
*   **Performance:** Login and sign-up operations should be completed quickly, ideally under 500ms.

**6. UI/UX Considerations**

*   The login and sign-up forms should be simple, clean, and easy to use.
*   Provide a "Show/Hide" toggle for password fields.
*   Include a link on the login page to the sign-up page, and vice-versa.
*   The header of the application should change based on authentication status (e.g., showing "Login/Sign Up" buttons vs. "My Account/Logout" buttons).

---
