# Auth Dashboard Task

This project is a React authentication dashboard built as part of a front-end technical assessment.

It includes Login, Register, and a protected Dashboard page integrated with a backend API.

---

## 🚀 Tech Stack

- React (Vite)
- React Router
- React Query
- Axios
- Tailwind CSS
- React Hook Form
- Zod Validation
- React Toastify

---

## ✨ Features

### Authentication

- User Login
- User Registration
- JWT Token handling
- Refresh token interceptor
- Logout functionality

### Protected Routing

- Dashboard accessible only to authenticated users
- Automatic redirect to Login if unauthorized

### Profile Bootstrap

- Fetches user profile on app load
- Loading gate while authenticating

### Form Validation

- Schema validation with Zod
- Error messages
- API error handling

### UX Enhancements

- Loading states
- Disabled submit while pending
- Toast notifications

---

## 📂 Project Structure

```

src/
├─ api/
├─ components/
│ └─ ui/
├─ context/
├─ hooks/
├─ pages/
├─ routes/
├─ schemas/
└─ utils/

```

---

## ⚙️ Setup & Run

```bash
git clone https://github.com/arashghh/auth-dashboard-task.git

cd auth-dashboard-task

npm install

npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file:

```
VITE_API_BASE_URL=https://mock.arianalabs.io
```

---

## 📌 Assumptions

- API follows the provided Swagger documentation
- JWT authentication with refresh tokens
- Profile endpoint: `/user/profile/`

---

## 🧠 Challenges

- Handling token refresh
- Protecting routes during profile bootstrap
- Managing async auth state

---

## 👨‍💻 Author

Arash Ghafouri

```

```
