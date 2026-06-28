# Arvog Product Management Dashboard

A premium, glassmorphic admin dashboard built with **Angular** and **Tailwind CSS**. It provides administrative control for CRUD operations, bulk file uploads, search/sorting filters, and reporting.

## Features

- **Auth Portal**: Fully secure login screen mapping user credentials and caching admin session statuses.
- **Glassmorphism Design**: Rich, modern visual styling using dark modes, customized tailwind color palettes, transitions, and hover-triggered micro-animations.
- **Products Catalog**: Complete CRUD management with server-side page control, sort by price (Ascending/Descending), and search filters.
- **Category Hierarchy**: Category CRUD listing complete hierarchies and parent relationships.
- **User Management**: Administrators can register, edit, and delete system users and assign roles.
- **Interactive File Uploads**: Upload bulk CSV sheets with tracking.
- **Report Downloader**: Interactive CSV and Excel report exports.

---

## Technical Stack

- **Framework**: Angular (v21)
- **Styling**: Tailwind CSS (v4)
- **Change Detection**: Zone.js (activated via `main.ts`)
- **HTTP Client**: Interceptor-based authentication attaching JWT Bearer tokens to outgoing API requests.

---

## Getting Started

### 1. Prerequisites

Ensure you have the following installed:
- **Node.js** (v18 or higher)
- **NPM** (packaged with Node.js)
- **Angular CLI** (optional, or run scripts via `npx ng`)

### 2. Install Dependencies

Navigate to the `avrog_dashboard` directory and run:
```bash
npm install
```

### 3. Connection to Backend

The dashboard is configured to connect to the backend server running at:
- **Default Base URL**: `http://localhost:3006/api`

If your backend is running on a different port or host, update the API base URL properties inside:
- [auth.service.ts](file:///c:/Users/sk225/OneDrive/Desktop/work/Personal/arvog_assignment/avrog_dashboard/src/app/services/auth.service.ts)
- [category.service.ts](file:///c:/Users/sk225/OneDrive/Desktop/work/Personal/arvog_assignment/avrog_dashboard/src/app/services/category.service.ts)
- [product.service.ts](file:///c:/Users/sk225/OneDrive/Desktop/work/Personal/arvog_assignment/avrog_dashboard/src/app/services/product.service.ts)
- [user.service.ts](file:///c:/Users/sk225/OneDrive/Desktop/work/Personal/arvog_assignment/avrog_dashboard/src/app/services/user.service.ts)

---

## Running the Application

### Development Server
Run the local dev server:
```bash
npm run start
```
Once started, open your browser and navigate to:
- **URL**: `http://localhost:4200`

### Build
To build the project for production:
```bash
npm run build
```
The build artifacts will be stored in the `dist/` directory.

### Testing
Run unit and component tests:
```bash
npm run test
```
