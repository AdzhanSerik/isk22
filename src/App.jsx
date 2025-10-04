import { Link, Outlet } from 'react-router-dom';
import './App.css'; // Добавьте свои стили

function App() {
  return (
    <div className="App-Layout h-screen flex flex-col justify-between">
      <header>
        <nav className='flex items-center justify-between p-10 bg-lime-300 text-white text-2xl'>
          {/* <Link> используется для навигации между маршрутами */}
          <Link to="/">Главная</Link>
          <Link to="/about">О нас</Link>
          <Link to="/contacts">Контакты</Link>
        </nav>
      </header>

      <main>
        {/* <Outlet> отображает соответствующий дочерний маршрут */}
        <Outlet />
      </main>

      <footer>
        <p>© 2025 Моё Приложение с RRD</p>
      </footer>
    </div>
  );
}

export default App;