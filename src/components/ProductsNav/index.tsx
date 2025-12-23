import { NavLink} from "react-router-dom";
import "./styles.css"

export default function ProductsNav() {
    return (
        <div className="products-nav .container">

            <nav className="navbar">
                <NavLink
                    to="computers"
                    className={({isActive}) =>
                        isActive ? "menu-item menu-active" : "menu-item"
                    }
                >
                    Computadores
                </NavLink>
                <NavLink
                    to="eletronics"
                    className={({isActive}) =>
                        isActive ? "menu-item menu-active" : "menu-item"
                    }
                >
                    Eletronicos
                </NavLink>
                <NavLink
                    to="books"
                    className={({isActive}) =>
                        isActive ? "menu-item menu-active" : "menu-item"
                    }
                >
                    Livros
                </NavLink>
            </nav>
        </div>
    )
}