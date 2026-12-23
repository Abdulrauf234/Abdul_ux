# Abdulrauf Shittu Saleh (`ABDUL_DX`) — Personal Portfolio

Personal portfolio website and Firebase-powered content administration dashboard for **Abdulrauf Shittu Saleh**.

## Stack

- **Frontend:** React 19, JavaScript, Vite, Framer Motion, Lucide Icons, pure CSS design tokens & 3D transforms
- **Backend (optional / production):** Firebase Authentication, Cloud Firestore, Firebase Storage

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` for the portfolio and `http://localhost:5173/admin` for the Administration Dashboard.

## Production Firebase Setup

1. Create a Firebase project and enable **Authentication** (Email/Password), **Cloud Firestore**, and **Firebase Storage**.
2. Copy `.env.example` to `.env` and populate your `VITE_FIREBASE_*` keys and `VITE_ADMIN_EMAILS`.
3. Deploy the included security rules (`firestore.rules` and `storage.rules`) to your Firebase project:
   ```bash
   firebase deploy --only firestore:rules,storage
   ```
4. Sign in at `/admin` and click **Sync All to Firestore** in the Overview tab to initialize all portfolio documents.
