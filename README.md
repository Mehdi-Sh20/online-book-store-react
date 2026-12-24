# 🛒 Online Book Store App

#### Description


A modern e-commerce bookstore application built with React.

This project was created for educational purposes only. It is inspired by modern e-commerce bookstore designs and is not affiliated with any real company. The book covers are unofficial illustrations, not the original published covers.

---

## 🔷🔹 Project Overview

Online Book Store is a modern web application built with React, TypeScript, Tailwind CSS, and Vite that allows users to browse, search, explore book details, and manage their shopping basket.
Design theme: "Magic Blue Stone"

- Multiple categories including popular books, children’s books, and recommended titles.
- Book details pages with descriptions, images, and add-to-basket functionality.
- Search functionality across multiple book sources.
- Shopping basket with product quantity management.
- Tailored animations and responsive UI with Tailwind CSS.

---

### 🔹 Live Demo
Watch the Bookstore App demonstration on YouTube:
[▶ Watch the Bookstore App Demo](https://youtu.be/c6Z3cOq0N1A)

---

### ⚡ Features

- Home page with image slideshow and featured products.
- Product pages for each book with synopsis, author info, and price.
- Popular books section with detailed pages.
- Basket functionality with quantity management.
- Toast notification displayed for 3 seconds when a product is removed from the shopping basket.
- Search functionality across multiple book sources (products, popular, childproducts and recommendbooks).
- Filter sidebar (UI only) for category, format, price, and language.
- Sort dropdown (UI only) by relevance, price, rating, or publication date.
- Responsive design for mobile, tablet, and desktop.
- Page transitions with animations using Framer Motion.

---

### 🛠 Technologies Used

- React 19.2.1 and React DOM 19.2.1 
- TypeScript 5.8.3 
- Vite 7.2.6 
- Tailwind CSS 3.4.18
- React Context API for shopping basket state management
- React Router DOM 7.14.0
- Framer Motion 12.23.26 for animations
- JSON Server 1.0.0-beta.15 for mock backend and API
- Axios 1.14.0 for HTTP requests
- React Icons & Font Awesome for icons
- Tailwind CSS customization for colors, fonts, and gradients

---
### 🔹 Project Structure 

```text
online-book-store/
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── types/
│   ├── App.css
│   ├── App.tsx
│   └── main.tsx
├── _data/
│   └── db.json
├── public/
│   └── screenshots-images/
├── index.html
└── README.md           
```
---

### 🔹 Getting Started

#### Prerequisites

- Node.js 20.19+ or 22.12+
- npm

#### Installation

1. Clone the repository:

```bash
git clone https://github.com/Mehdi-Sh20/online-book-store-react.git
cd online-book-store-react
```

2. Install dependencies:

```bash
npm install
```

3. Start the JSON Server:

```bash
npx json-server _data/db.json --port 3001
```

4. Start the development server in a separate terminal:

```bash
npm run dev
```

5. Open the application:

```text
http://localhost:5173/
```

**Note:** Keep both servers running while using the application.

---

### 🔹 API Endpoints

This project uses a mock JSON Server at `http://localhost:3001`.

- `/products`
- `/childproducts`
- `/recommendbooks`
- `/popular`
- `/orderBooks`
- `/rating`
 
---

### 🎨 Tailwind CSS Customization

- Custom colors, fonts, backgrounds, and gradients for branding and books

---

### 📸 Screenshots

#### Desktop Views

![Home Page](public/screenshots-images/home-page/home1-1.jpg)
---
![Home Page](public/screenshots-images/home-page/home2.jpg)
---
![Home Page](public/screenshots-images/home-page/home3.jpg)
---
![Popular Books Explain Page](public/screenshots-images/popular-book-page/popular-book-second-item-2.jpg)
---
![Popular Books Explain Page](public/screenshots-images/popular-book-page/popular-book-second-item-3.jpg)
---
![Children's Books Page](public/screenshots-images/childrens/childrens1.jpg)
---
![Children's Books Page](public/screenshots-images/childrens/childrens2.jpg)
---
![Children's Books Page](public/screenshots-images/childrens/childrens4.jpg)
---
![Children's Books Page](public/screenshots-images/childrens/childrens5.jpg)
---
![Childrens Product Explain Page](public/screenshots-images/childrens-explain-page/childrens-explain-second-item-1.jpg)
---
![Childrens Product Explain Page](public/screenshots-images/childrens-explain-page/childrens-explain-second-item-2.jpg)
---
![Childrens Product Explain Page](public/screenshots-images/childrens-explain-page/childrens-explain-second-item-3.jpg)
---
![Basket Page](public/screenshots-images/basket/basket-1.jpg)
---
![Basket Page – Product Removal display Toast](public/screenshots-images/basket/basket-remove-item-toast-3.jpg)
---
![Sign-up – Footer Section](public/screenshots-images/footer-register/footer.jpg)
---
![Search Results](public/screenshots-images/search-items/search-with-book-name-3.jpg)
---
![Search Results](public/screenshots-images/search-items/search-result-with-book-name-3.jpg)
---
![Footer Section – Link Our Shop](public/screenshots-images/footer-register/footer-link-shop-1.jpg)
---
#### Responsive Views

![Responsive Home Page – Tablet](public/screenshots-images/tablet-responsive/home-1.jpg)
---
![Responsive Home Page – Tablet](public/screenshots-images/tablet-responsive/home-3.jpg)
---
![Responsive Popular Book Page – Tablet](public/screenshots-images/tablet-responsive/popular-book-2.jpg)
---
![Responsive Childrens Page – Tablet](public/screenshots-images/tablet-responsive/childrens-recommended-1.jpg)
---
![Mobile Home Page – Mobile Navigation](public/screenshots-images/mobile-responsive/home-search-result-1.jpg)
---
![Mobile Home Page – Mobile Navigation](public/screenshots-images/mobile-responsive/childrens-recommend-1.jpg)
---
![Mobile Home Page – Mobile Navigation](public/screenshots-images/mobile-responsive/basket-item-1.jpg)
---
![Mobile Home Page – Mobile Navigation](public/screenshots-images/mobile-responsive/home-3.jpg)
