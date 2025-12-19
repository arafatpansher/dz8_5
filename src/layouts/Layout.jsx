import { Link, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <header className="header">
        <nav>
          <Link to="/">Главная</Link>
          <Link to="/about">О нас</Link>
          <Link to="/posts">Посты</Link>
        </nav>
      </header>

      <main className="content">
        <Outlet />
      </main>

      <footer className="footer">© 2025</footer>
    </>
  );
}

export default Layout;
