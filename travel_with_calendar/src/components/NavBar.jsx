import { NavLink } from "react-router-dom";
import styles from "./NavBar.module.css";
import { useAuth } from "../context/context";

const NavBar = () => {
  const { isLogged, logout } = useAuth();

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.menuItems}>
          <NavLink
            to="/"
            className={({ isActive }) => isActive ? styles.active : styles.link}
          >
            Lista nézet
          </NavLink>

          {isLogged && <NavLink
            to="/form"
            className={({ isActive }) => isActive ? styles.active : styles.link}
          >
            Új hozzáadása
          </NavLink>
          }
          <NavLink
            to="/calendar"
            className={({ isActive }) => isActive ? styles.active : styles.link}
          >
            Naptár nézet
          </NavLink>
        </div>
        <div className={styles.spacer}>
          {!isLogged ? <div className={styles.login}>
            <NavLink to="/login" className={({ isActive }) => isActive ? styles.active : styles.link}>
              Bejelentkezés
            </NavLink>
          </div>
            : <div className={styles.login}>
              <a className={({ isActive }) => isActive ? styles.active : styles.link} onClick={() => logout()}>
                Kijelentkezés
              </a>
            </div>}
        </div>
      </nav>
    </>
  );
}

export default NavBar;