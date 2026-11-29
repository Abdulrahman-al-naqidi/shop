import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <nav className="navbar">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
