# Banashree Enterprises - Local Setup Guide

Follow these steps to run the Banashree Enterprises website on your local machine.

## Prerequisites
- **Node.js**: Ensure you have Node.js installed (v18 or higher recommended). [Download here](https://nodejs.org/).
- **npm**: Usually comes with Node.js.

## Setup Steps

### 1. Download the Project
Download the project files from AI Studio (using the **Settings > Export to ZIP** option or via GitHub if you've synced it).

### 2. Install Dependencies
Open your terminal/command prompt in the project root folder and run:
```bash
npm install
```

### 3. Firebase Configuration
The app uses Firebase for the gallery, reviews, and admin dashboard.
- Ensure the `firebase-applet-config.json` file is present in the root directory.
- If you are setting up your own Firebase project:
  1. Go to the [Firebase Console](https://console.firebase.google.com/).
  2. Create a new project.
  3. Add a Web App to get your config object.
  4. Update `firebase-applet-config.json` with your new credentials.

### 4. Public Assets (Images)
For the website to show your real work, you must upload your photos to the following folders in the file explorer:

#### Logo
- Upload your logo as **`public/logo.jpg`**

#### Gallery Photos (Upload to `public/gallery/`)
Rename your photos exactly as follows and upload them to the `public/gallery/` folder:
1.  **`gate_sliding.jpg`** (The wooden sliding gate)
2.  **`kitchen_green.jpg`** (The green modular kitchen)
3.  **`wardrobe_loft.jpg`** (The wooden wardrobe)
4.  **`wardrobe_blue.jpg`** (The deep blue wardrobe)
5.  **`kitchen_blue.jpg`** (The blue modular kitchen)
6.  **`kitchen_modern.jpg`** (The minimalist blue-grey kitchen)
7.  **`shed_industrial.jpg`** (The large industrial warehouse)
8.  **`shed_interior.jpg`** (Internal view of the factory shed)
9.  **`shed_entrance.jpg`** (Gate/entrance under construction)
10. **`shed_small.jpg`** (Small white/grey shed)
11. **`shed_blue_roof.jpg`** (Large building with blue roofing)
12. **`shed_terrace.jpg`** (Residential house with red terrace roof)
13. **`railing_balcony.jpg`** (SS balcony railing)
14. **`railing_temple.jpg`** (SS temple railing)
15. **`railing_stairs.jpg`** (SS staircase railing)
16. **`grill_gate.jpg`** (SS safety grill gate)

### 5. Run the Development Server
Start the app locally by running:
```bash
npm run dev
```
The app will be available at `http://localhost:3000`.

## Building for Production
To create a production-ready build:
```bash
npm run build
```
The static files will be generated in the `dist/` folder.

## Project Structure
- `src/`: React source code.
- `public/`: Static assets (images, logo).
- `firebase.ts`: Firebase initialization logic.
- `App.tsx`: Main routing and view management.
