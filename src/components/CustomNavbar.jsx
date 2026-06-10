import { NavLink } from "react-router-dom"

function CustomNavbar() {
    return (
        <nav className="customNavbar">
            <h2>Waether APP</h2>

            <div className="navLinks">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "activeNavLink" : ""
                    }
                >
                    Home
                </NavLink>
            </div>
        </nav>
    )
}

export default CustomNavbar
