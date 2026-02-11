import Header from "../components/Header"
import Footer from "../components/Footer"
import PageNav from "../components/PageNav"
import { useState } from "react"
import { useAuth } from "../contexts/authContext"
import { useNavigate } from "react-router-dom"
import Spinner from "../components/Spinner"

export default function Register(){

    const {register, isLoading, error} = useAuth()
    const navigate = useNavigate()

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    async function handleSubmit(e){
        e.preventDefault()
        if(!username || !password) return
        const success = await register(username, password)
        if(success){
            navigate("/login")
        }

    }

    if(isLoading){
        return <Spinner />
    }

    return(
        <div>
        <Header />
        <PageNav />
          <h2>Register</h2>
          {error && <p>{error}</p>}
          <form onSubmit={handleSubmit}>
            <div>
                <label>Username</label>
                <input 
                    value={username}
                    type="text"
                    onChange={(e)=>setUsername(e.target.value)}
                />
            </div>
            <div>
                <label>Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  />
            </div>
            <button disabled={isLoading}>Submit</button>
          </form>
          <Footer />
        </div>
    )
}