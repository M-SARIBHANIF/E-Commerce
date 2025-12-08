# E-Commerce Project — React, Tailwind CSS, Node.js & MongoDB

An end-to-end e-commerce website with a **control panel**, created to revise and strengthen **Web Development** and **API Development** concepts using a modern full-stack approach.

---

## 🚀 Tech Stack

Frontend:

* React (Vite)
* Tailwind CSS

Backend:

* Node.js
* Express.js

Database:

* MongoDB

---

## 📦 Create React App Using Vite (in current folder)

```bash
npm create vite@latest ./
```

Follow the prompts, then install dependencies:

```bash
npm install
```

---

## 🎨 Install & Configure Tailwind CSS (Vite)

Official guide:
[https://tailwindcss.com/docs/installation/using-vite](https://tailwindcss.com/docs/installation/using-vite)

### 1. Install Tailwind and Vite plugin

```bash
npm install tailwindcss @tailwindcss/vite
```

---

### 2. Configure the Vite Plugin

Update your `vite.config.js`:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

---

### 3. Import Tailwind in `index.css`

Add this to your `src/index.css` file:

```css
@import "tailwindcss";
```
install react router dom
npm install react-router-dom
install material ui
install react icons
---

## ▶️ Run the Project

```bash
npm run dev
```

Open the shown localhost URL in your browser.

---

## 📁 Suggested Folder Structure

```
/src
   /components
   /pages
   /services
   /utils
   App.jsx
   main.jsx
/server
   /controllers
   /models
   /routes
   server.js
```

---