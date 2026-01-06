# 🔐 React Authentication System using Auth0

This project is a simple authentication system built using **React** and **Auth0**.  
It demonstrates how to implement secure login, logout, and user profile handling in a modern React application.

---

## 🚀 Features

- Secure authentication using Auth0
- Login and Logout functionality
- Display authenticated user profile
- Conditional rendering based on authentication status
- Easy to configure and extend
- Clean and beginner-friendly implementation

---

## 🛠️ Tech Stack

- React
- Auth0 React SDK
- JavaScript (ES6+)
- HTML & CSS

---

## 📂 Project Structure

src/
│── App.jsx
│── index.jsx
│── components/
│ └── Profile.jsx
│── styles/
│ └── styles.css

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/SALIK-JAVID/React-Authentication-system-using-Auth0.git
cd react-auth0-authentication
npm install
npm i @auth0/auth0-react
npm run dev / npm start

```
# Wrap your app with Auth0Provider:
``` 

<Auth0Provider
  domain="YOUR_AUTH0_DOMAIN"
  clientId="YOUR_AUTH0_CLIENT_ID"
  authorizationParams={{
    redirect_uri: window.location.origin,
  }}
>
  <App />
</Auth0Provider>
```

