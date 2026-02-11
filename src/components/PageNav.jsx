import { NavLink } from "react-router-dom"
import styles from "./PageNav.module.css"
import { useAuth } from "../contexts/authContext"

export default function PageNav(){

  const {user, logout} = useAuth()
  console.log(user)

  return(
    <nav className={styles.nav}>
      <ul>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/about">About</NavLink></li>
        {!user &&<li><NavLink to="/login">Login</NavLink></li>}
        {!user && <li><NavLink to="register">Register</NavLink></li>}
        {user && (<li><p>Logged in as {user} </p></li>)}
        {user && <button onClick={()=>logout()}>Logout</button>}

      </ul>
    </nav>
  )
}