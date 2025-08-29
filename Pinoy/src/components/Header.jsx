import { Link } from "react-router-dom";
import { FaHeart, FaHome } from "react-icons/fa";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/">
           Filipino Recipes
        </Link>

        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto gap-3">
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center gap-2" to="/">
                <FaHome /> Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center gap-2" to="/favorites">
                <FaHeart /> Favorites
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}