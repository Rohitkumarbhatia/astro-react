import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <h2 className="logo">Astro Website</h2>
        <nav>
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;