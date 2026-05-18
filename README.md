# Udacity Full-Stack JavaScript Developer Nanodegree Projects

Welcome to the repository containing the projects I completed during my **Udacity Full-Stack JavaScript Developer Nanodegree**! This space showcases a collection of backend and frontend applications built using modern JavaScript/TypeScript technologies, databases, and frameworks.

Each folder contains a separate, fully realized project with its own design, documentation, and implementation details.

---

## Project Showcase

### 1. [Image Resizing API](./imageresizingapi)
A high-performance **Node.js & Express** application written in **TypeScript** that serves as an image processing helper. It resizes images on-the-fly and implements a smart caching mechanism to optimize response times.
*   **Key Features:**
    *   On-demand image resizing via query parameters (width, height).
    *   Local caching of resized images to prevent redundant processing.
    *   Robust unit testing with **Jasmine** (endpoints & image processor logic).
    *   Strict linting and formatting with **ESLint** and **Prettier**.
*   **Technologies:** Node.js, Express, TypeScript, Sharp, Jasmine, Spec Reporter.

### 2. [MyStore Angular](./mystore(angular))
A modern, responsive e-commerce storefront built with **Angular**. The application features an interactive catalog, a detailed product view, an active shopping cart, and a checkout form that simulates the user purchase journey.
*   **Key Features:**
    *   Product catalog display and item-specific detail pages.
    *   Dynamic shopping cart supporting adding, updating, and removing items.
    *   Complete checkout workflow with form validation and feedback.
    *   Clean, modular component architecture.
*   **Technologies:** Angular, TypeScript, CSS, HTML5, RxJS.

### 3. [Storefront Backend API](./storefrontbackend)
A complete, production-ready **RESTful API** backend for an e-commerce storefront. It features a database schema designed to support users, products, and order tracking, secured with JWT authentication.
*   **Key Features:**
    *   Relational database designed and managed using **PostgreSQL** and migrations.
    *   CRUD operations for Products, Users, and Orders.
    *   Secure password hashing using **bcrypt** and route protection with **JSON Web Tokens (JWT)**.
    *   Comprehensive test suite auditing models and endpoint controllers with **Jasmine**.
*   **Technologies:** Node.js, Express, TypeScript, PostgreSQL, db-migrate, Jasmine, JWT, bcrypt.

---

## Getting Started

To explore or run any of these projects locally:

1. Clone this repository:
   ```bash
   git clone <https://github.com/munirabushamaa/UdacityProjects>
   ```
2. Navigate to the desired project directory:
   ```bash
   cd imageresizingapi      # For Image Resizing API
   # OR
   cd mystore(angular)      # For MyStore Angular
   # OR
   cd storefrontbackend     # For Storefront Backend
   ```
3. Follow the setup and installation instructions provided in each project's respective `README.md` or `REQUIREMENTS.md` file.

---

*Thank you for visiting! Feel free to explore the codebases to see the development methodologies and patterns used.*
