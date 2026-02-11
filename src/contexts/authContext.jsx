import { createContext, useEffect, useReducer, useContext } from "react";
import { login as loginService, register as registerService } from "../services/authService";


const AuthContext = createContext()

function AuthProvider({children}){

    const initialState = {
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading:false,
        error: null        
    }

    function reducer(state, action){
        switch(action.type){
            case 'LOADING':
            return {
                ...state,
                isLoading:true,
                error:null
            }
            case "LOGIN/SUCCESS":
                return{
                    ...state,
                    user: action.payload.user,
                    token: action.payload.token,
                    isAuthenticated:true,
                    isLoading:false
                }

            case "LOGOUT":
                return initialState

            case "ERROR":
                return{
                    ...state, 
                    error: action.payload,
                    isLoading:false
                }

            default:
                throw new Error("Unknown auth action")
        }
    }

    const [state, dispatch] = useReducer(reducer, initialState)
    const {user, token, isAuthenticated, isLoading, error} = state

    useEffect(()=>{
        const storedAuth = localStorage.getItem("auth")
        if(storedAuth){
            const parsed = JSON.parse(storedAuth)
            dispatch({
            type:'LOGIN/SUCCESS',
            payload: parsed
        })
        }   
    },[])

    async function login(username, password){
        dispatch({type:"LOADING"})
        try{
            const data = await loginService(username, password)
            dispatch({
                type:"LOGIN/SUCCESS",
                payload:{
                    user: data.user.username,
                    token: data.token
                }
            })
            localStorage.setItem("auth",JSON.stringify({user: data.user.username, token: data.token}))
            return true
        }catch(err){
            dispatch({type:"ERROR", payload: err.message})
            return false
        }
    }

    async function register(username, password) {
        dispatch({type: "LOADING"})
        try{
            await registerService(username,password)
            dispatch({type:'LOADING'})
            return true
        }catch(err){
            dispatch({
                type:"ERROR",
                payload: err.message || "registration failed"
            })
            return false
        }
    }

    function logout(){
        localStorage.removeItem("auth")
        dispatch({type: "LOGOUT"})
    }
    

    return(
        <AuthContext.Provider value={{user, token, isAuthenticated, isLoading, error, login, logout, register}}>
            {children}
        </AuthContext.Provider>
    )

}

function useAuth() {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error("useAuth must be used inside AuthProvider");
  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export { AuthProvider, useAuth }