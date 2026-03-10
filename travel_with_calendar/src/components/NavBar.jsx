import { NavLink } from "react-router-dom";
import styles from "./NavBar.module.css";

const NavBar = () => {
  return (
    <nav className={styles.navbar}>
      <NavLink 
        to="/" 
        className={({isActive}) => isActive ? styles.active : styles.link}
      >
        Lista nézet
      </NavLink>

      <NavLink 
        to="/form"
        className={({isActive}) => isActive ? styles.active : styles.link}
      >
        Új hozzáadása
      </NavLink>

      <NavLink 
        to="/calendar"
        className={({isActive}) => isActive ? styles.active : styles.link}
      >
        Naptár nézet
      </NavLink>
    </nav>
  );
}

export default NavBar;