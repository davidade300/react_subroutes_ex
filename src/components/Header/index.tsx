import { Link, NavLink } from "react-router-dom";
import "./styles.css";
import HomeIcon from "../../images/home.svg"

export default function Header() {
  return (
    <header>
      <div className="header-content-container container">
        
        <nav className="navbar">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive ? "menu-item menu-active" : "menu-item"
            }
          >
            Inicio
          </NavLink>
          <NavLink
            to="/promotion"
            className={({ isActive }) =>
              isActive ? "menu-item menu-active" : "menu-item"
            }
          >
            Promocao
          </NavLink>
          <NavLink
            to="/sub"
            className={({ isActive }) =>
              isActive ? "menu-item menu-active" : "menu-item"
            }
          >
            Participar
          </NavLink>
          <Link to={"/"}>
        </Link>
        </nav>
          <img src={HomeIcon} alt="Home"  />
      </div>
    </header>
  );
}
