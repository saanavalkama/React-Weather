import { createContext, useContext, useState, useEffect } from "react";
import { getFavorites, addFavorite, removeFavorite  } from "../services/favoriteServices";
import { useAuth } from "./authContext";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const { token, isAuthenticated } = useAuth(); // get token from auth
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // load favorites if user is authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    setLoading(true);
    getFavorites(token)
      .then(data => setFavorites(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [isAuthenticated, token]);

  // add favorite
  async function addFav(city, lat, lng) {
    try {
      setLoading(true);
      const newFav = await addFavorite(city,lat,lng, token);
      setFavorites(prev => [...prev, newFav]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // remove favorite
  async function removeFav(cityId) {
    console.log(typeof cityId);
    try {
      setLoading(true)
      await removeFavorite(cityId, token)
      setFavorites(prev => prev.filter(f => f._id !== cityId));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function isFav(lat, lng) {
    return favorites.some(f => f.latitude === lat && f.longitude === lng);
  }

  return (
    <FavoritesContext.Provider value={{ favorites, loading, error, addFav, removeFav, isFav }}>
      {children}
    </FavoritesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites must be used within FavoritesProvider");
  return context;
}
