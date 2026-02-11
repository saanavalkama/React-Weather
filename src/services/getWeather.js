export async function getWeather(lat,lon) {
  try{
    const url = `http://localhost:3000/api/weather/${lat}/${lon}`;
    const res = await fetch(url)
    if(!res.ok){
        throw new Error("Failed to fetch")
    }
    return  await res.json()
  } catch (err){
    console.log(err)
  }
}