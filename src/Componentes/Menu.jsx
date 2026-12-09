import { NavLink } from "react-router-dom";

export default function Menu() {
    return (
        <header className="menu">
            <div className="menu-interior">
                <NavLink className="marca" to="/cuanto-pongo">
                    <span className="marca-logo" aria-hidden="true">$</span>
                    <span>Cuánto Pongo<span className="marca-signo">?</span></span>
                </NavLink>
                <nav className="menu-links">
                    <NavLink className="menu-link" to="/cuanto-pongo/calcular">Calcular</NavLink>
                    <NavLink className="menu-link" to="/cuanto-pongo/ayuda">Ayuda</NavLink>
                </nav>
            </div>
        </header>
    );
}
