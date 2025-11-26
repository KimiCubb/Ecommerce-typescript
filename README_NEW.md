# 🛒 Advanced React Ecommerce

A modern, full-featured ecommerce application built with React, TypeScript, and Bootstrap. Features a complete shopping experience with product browsing, cart management, and checkout flow.

## ✨ Features

### 🎯 Core Features

- **Modern React Architecture** - Built with React 19, TypeScript, and Vite
- **State Management** - Redux Toolkit for cart state with session persistence
- **Data Fetching** - React Query for efficient API data management
- **Responsive Design** - Bootstrap 5.3 with custom styling and animations
- **Product Catalog** - Integration with Fake Store API
- **Shopping Cart** - Full CRUD operations with quantity management
- **Checkout Flow** - Complete form validation and order processing
- **Toast Notifications** - User feedback for all cart actions

### 🎨 UI/UX Features

- **Flip-Card Products** - Interactive product cards with descriptions
- **Category Filtering** - Dynamic product filtering by category
- **Image Error Handling** - Fallback placeholder images
- **Loading States** - Skeleton loading and spinners
- **Animations** - Custom CSS animations and Bootstrap transitions
- **Modal System** - Cart and checkout in responsive modals

### 🔧 Technical Features

- **TypeScript** - Full type safety throughout the application
- **ESLint** - Code quality and consistency enforcement
- **Modular Architecture** - Clean separation of concerns
- **Custom Hooks** - Reusable logic for Redux and toasts
- **Error Boundaries** - Graceful error handling
- **Performance Optimized** - Code splitting and lazy loading

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to project directory
cd ecommerce-typescript

# Install dependencies
npm install

# Start development server
npm run dev

# Open your browser to http://localhost:5173
```

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🏗️ Project Structure

```
src/
├── api/             # API integration and data fetching
├── components/      # React components
│   ├── ProductCard.tsx
│   ├── ShoppingCart.tsx
│   ├── Checkout.tsx
│   └── ...
├── contexts/        # React contexts
├── hooks/           # Custom hooks
├── store/           # Redux store and slices
├── types/           # TypeScript type definitions
├── utils/           # Utility functions
└── index.css        # Global styles and animations
```

## 🎨 Styling

The application uses **Bootstrap 5.3** as the primary CSS framework with:

- Custom brand gradient colors
- CSS animations for interactive elements
- Responsive design patterns
- Custom component styling

## 🛠️ Technologies Used

### Frontend

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Bootstrap 5.3** - CSS framework

### State Management

- **Redux Toolkit** - Global state management
- **React Query** - Server state and caching
- **Session Storage** - Cart persistence

### Development

- **ESLint** - Code linting
- **React Query DevTools** - Development debugging
- **Vite HMR** - Hot module replacement

## 🌟 Key Components

### ProductCard

Interactive flip cards with product images, descriptions, and "Add to Cart" functionality.

### ShoppingCart

Modal-based cart with quantity controls, item removal, and total calculations.

### Checkout

Multi-step form with validation, order summary, and payment simulation.

### CategoryFilter

Dynamic dropdown for filtering products by category.

## 🎯 API Integration

Uses the **Fake Store API** for:

- Product listings with images and details
- Category management
- Realistic ecommerce data simulation

## 🎨 Custom Animations

- **Flip-card effect** for product details
- **Bounce-in animations** for success states
- **Hover effects** for interactive elements
- **Loading spinners** for async operations

## 📱 Responsive Design

Fully responsive across all device sizes:

- **Mobile-first** approach
- **Bootstrap grid system**
- **Flexible layouts**
- **Touch-friendly interactions**

## 🔮 Future Enhancements

- User authentication and profiles
- Product reviews and ratings
- Advanced search and filtering
- Payment gateway integration
- Order history and tracking
- Wishlist functionality

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using React, TypeScript, and Bootstrap
