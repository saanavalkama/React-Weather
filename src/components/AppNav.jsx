import { NavLink } from "react-router-dom";
import styles from "./AppNav.module.css"

export default function AppNav(){
  return(
    <nav className={styles.nav}>
     <ul>
       <li><NavLink to="/favorites">Favorites</NavLink></li>
       <li><NavLink to="/settings">Settings</NavLink></li>
     </ul>
    </nav>
  )
}