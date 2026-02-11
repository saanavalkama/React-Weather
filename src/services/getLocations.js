
export async function getLocations(query, signal){

  if(!query) return []

  try{
    const res = await fetch(`http://localhost:3000/api/locations?q=${query}`,{signal})
    if(!res.ok){
        throw new Error('Something went worong while fetching')
    }
        
    const data = await res.json()
    return data
  } catch(err){
    console.log(err)
  }  
}