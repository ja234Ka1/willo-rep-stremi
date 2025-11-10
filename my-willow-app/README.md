# Willow - A Next.js & Firebase Streaming App

This is a Next.js starter project built with Firebase, designed for a luxury streaming experience. It includes features like movie browsing, user authentication, watchlists, and an admin dashboard.

## Tech Stack

- **Framework**: Next.js (with App Router)
- **Database & Auth**: Firebase (Firestore & Authentication)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: lucide-react

---

## Getting Started Locally

To run this project on your own machine after exporting it, follow these steps.

### 1. Prerequisites

- Node.js (v18 or later recommended)
- A Firebase project. You can create one for free at the [Firebase Console](https://console.firebase.google.com/).

### 2. Install Dependencies

Navigate to your project directory and install the necessary packages using npm (or your preferred package manager):

```bash
npm install
```

### 3. Configure Firebase

You need to connect the application to your own Firebase project.

1.  Go to your Firebase project in the Firebase Console.
2.  In the Project Overview, click the "Web" icon (`</>`) to add a new web app (or select your existing web app).
3.  Go to **Project Settings** > **General**.
4.  Find the "Your apps" section and look for the **Firebase SDK snippet**. Select the `config` option.
5.  You will see a configuration object. Copy this object.

    ```javascript
    const firebaseConfig = {
      apiKey: "AIz...",
      authDomain: "your-project-id.firebaseapp.com",
      projectId: "your-project-id",
      storageBucket: "your-project-id.appspot.com",
      messagingSenderId: "123...",
      appId: "1:123...:web:abc...",
    };
    ```

6.  Open the `src/firebase/config.ts` file in your project.
7.  Replace the existing `firebaseConfig` object with the one you just copied from your Firebase project.

### 4. Set Up Firestore Security Rules

The security of your database depends on the rules you set.

1.  In your local project, open the `firestore.rules` file.
2.  Copy the entire content of this file.
3.  In the Firebase Console, go to **Build > Firestore Database**.
4.  Select the **Rules** tab.
5.  Paste the rules you copied into the editor and click **Publish**.

### 5. Enable Firebase Authentication

For the login system to work, you need to enable the authentication providers.

1.  In the Firebase Console, go to **Build > Authentication**.
2.  Select the **Sign-in method** tab.
3.  Enable the providers you wish to use. This project is configured for:
    - **Email/Password**
    - **Google**
    - **Anonymous** (optional, but good for guest features)

### 6. Run the Development Server

Now you're ready to start the application.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.
