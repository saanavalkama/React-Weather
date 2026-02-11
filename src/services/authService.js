const API = 'http://localhost:3000/api/auth'

export async function login(username,password){

    
    try{
        const res = await fetch(`${API}/login`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({username,password})

        })

    const data = await res.json()
    console.log(data)
    
    if(!res.ok){
        throw new Error(res.error || "failed to login")
    }

    

    return data
    } catch(err){
        console.log(err)
        throw err
    }
}

export async function register(username,password){
    try{
        const res = await fetch(`${API}/register`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({username,password})
        })
        if(!res.ok){
            throw new Error('Failed to fetch')
        }
        return await res.json()
    } catch(err){
        console.log(err)
    }
}