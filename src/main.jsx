import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';
import About from './pages/About.jsx'; // Создайте этот компонент
import Home from './pages/Home.jsx';   // Создайте этот компонент
import Contacts from './pages/Contacts.jsx';   // Создайте этот компонент
import './index.css'
import App from './App.jsx'

// 1. Создание маршрутизатора
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // Корневой компонент (шаблон/лейаут)
    children: [
      {
        path: '/',
        element: <Home />, // Компонент для главной страницы
      },
      {
        path: 'about',
        element: <About />, // Компонент для страницы "О нас" (путь: /about)
      },
      {
        path: 'contacts',
        element: <Contacts />, // Компонент для страницы "О нас" (путь: /about)
      },
      // Добавьте другие маршруты здесь
    ],
  },
  // Дополнительный маршрут для 404 (за пределами корневого)
  {
    path: '*',
    element: <div>404 Not Found</div>,
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
