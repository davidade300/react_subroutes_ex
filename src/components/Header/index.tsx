import {Link, NavLink} from "react-router-dom";
import "./styles.css";
import HomeIcon from "../../images/home.svg"

export default function Header() {
    return (
        <header>
            <div className="header-content-container container">

                <nav className="navbar">
                    <NavLink
                        to="/home"
                        className={({isActive}) =>
                            isActive ? "menu-item menu-active" : "menu-item"
                        }
                    >
                        Inicio
                    </NavLink>
                    <NavLink
                        to="/products"
                        className={({isActive}) =>
                            isActive ? "menu-item menu-active" : "menu-item"
                        }
                    >
                        Produtos
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({isActive}) =>
                            isActive ? "menu-item menu-active" : "menu-item"
                        }
                    >
                        Sobre-Nos
                    </NavLink>
                </nav>
                <Link to={"/"}>
                    <img src={HomeIcon} alt="Home"/>
                </Link>
            </div>
        </header>
    );
}
