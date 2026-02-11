import Header from "./Header"
import PageNav from "./PageNav"
import Footer from "./Footer"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/authContext"
import Spinner from "./Spinner"


export default function Login(){

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()
    const {login, isLoading, error} = useAuth()

    async function handleSubmit(e){
        e.preventDefault()
        if(!username || !password) return
        console.log(username)
        const success = await login(username, password)
        if(success){
            navigate('/')
        }
    }

    if(isLoading){
        return <Spinner />
    }

    return(
        <div>
            <Header />
            <PageNav />
            {error && <p>{error}</p>}
            <form onSubmit={handleSubmit}>
                <h2>Login</h2>
                <div>
                    <label>Username</label>
                    <input
                      type="text"
                      value={username}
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
                <button>submit</button>
            </form>
            <Footer/>
        </div>
    )

}