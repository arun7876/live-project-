# HCP Project Live Deployment

Firebase is used only for Authentication. Host the React app and both APIs separately.

## 1. Firebase Auth

In Firebase Console:

1. Open your Firebase project.
2. Go to Authentication > Sign-in method.
3. Enable Email/Password.
4. Go to Project settings > General > Your apps.
5. Copy the web app config values into the frontend host environment variables.

Frontend Firebase variables:

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...
```

Add your deployed frontend domain in Firebase Authentication > Settings > Authorized domains.

## 2. Backend Hosting

Deploy the two backend services separately.

Prediction API:

- Root directory: `backend`
- Build command: `pip install -r requirements.txt`
- Start command: `gunicorn app:app`
- Health URL after deploy: `/`

Chat API:

- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Environment variable: `GEMINI_API_KEY=your_key_here`
- Health URL after deploy: `/`

Both backends read the host-provided `PORT` value automatically.

## 3. Frontend Hosting

Use Vercel or Netlify for the React/Vite frontend.

Frontend build settings:

- Root directory: project root
- Build command: `npm run build`
- Output directory: `dist`

Frontend API variables:

```env
VITE_PREDICTION_API_URL=https://your-prediction-api-url
VITE_CHAT_API_URL=https://your-chat-api-url
```

The included `vercel.json` handles React Router refreshes on nested pages.

## 4. Local Run

Open three terminals from:

```powershell
D:\arun\project\HCP-Project\HCP-Project\HCP-Project-main
```

Frontend:

```powershell
npm install
copy .env.example .env
npm run dev
```

Prediction API:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

Chat API:

```powershell
cd backend
npm install
copy .env.example .env
npm start
```

## Security

Do not publish `backend/.env`. If API keys were ever committed or shared, rotate them before going live.
