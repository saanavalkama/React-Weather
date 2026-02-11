import Header from "../components/Header";
import Footer from "../components/Footer";
import PageNav from "../components/PageNav";
import { useFavorites } from "../contexts/favoritesContext";
import { useNavigate } from "react-router-dom"



export default function Favorites(){

    const {favorites, error} = useFavorites()
    
    
    return(
        <div>
            <Header/>
            <PageNav />
            {error && <p>{error}</p>}   
            <h2>Favorites</h2>
            <ul>
            {favorites && favorites.map(ele => <Favorite key={ele._id} favorite={ele}/>)}
            </ul>
            <Footer/>
        </div>
    )
}

function Favorite({favorite}){

    const navigate = useNavigate()
    const {removeFav} = useFavorites()
    

    function handleClick(){
        navigate(`/app?lat=${favorite.latitude}&lng=${favorite.longitude}`)  
    }
    
    return(
        <li>
            <p>{favorite?.cityName}</p>
            <button onClick={handleClick}>Check weather</button>
            <button onClick={() => removeFav(favorite._id)}>Delete</button>
        </li>
    )
}