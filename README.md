
# **NxTWatch – React Video Streaming Application**

NxTWatch is a video streaming web application inspired by YouTube, built using **React**, **Vite**, **React Router**, and **Styled Components**.
It supports authentication, theme switching, video listing, video player, saved videos, and more — fully integrated with the **CCBP video APIs**.

---

## **Features**

### **Authentication**

* Login with JWT token
* Protected routes using React Router
* Logout confirmation popup

### **Theme System**

* Light / Dark mode
* Global theme management using React Context

### **Video Streaming**

* Home videos
* Trending videos
* Gaming videos
* Video details page with embedded YouTube player
* Lazy-loaded thumbnails and optimized API rendering

### **Saved Videos**

* Save/unsave videos
* Persistent using `localStorage`
* Dedicated page to view saved content

### **UI & UX**

* Responsive layout
* Header + Sidebar layout
* Styled-components
* Skeleton loaders
* Error & Retry screens

---

## **Tech Stack**

* **React 19**
* **Vite**
* **React Router 7**
* **Styled-components**
* **React Player**
* **Date-fns**
* **JS Cookie**
* **React Icons**
* **React Loader Spinner**

---

## **Folder Structure**

```
src/
│── components/
│   ├── Header/
│   ├── Sidebar/
│   ├── Home/
│   ├── Trending/
│   ├── Gaming/
│   ├── SavedVideos/
│   ├── VideoCard/
│   ├── VideoItemDetails/
│   ├── ProtectedRoute/
│   └── Layout/
│
│── context/
│   └── NxtWatchContext.jsx
│
│── hooks/
│   └── useLazyLoadImage.js
│
│── config/
│   └── api.js
│
│── App.jsx
│── main.jsx
│── index.css
```

---

