import {BrowserRouter, Routes, Route} from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Homepage from './pages/HomePage'
import About from './pages/About'
const AppLayout = lazy(() => import('./pages/AppLayout')  )
import Login from './components/Login'
import { WeatherProvider } from './contexts/weatherContext'
import { LocationProvider } from './contexts/locationContext'
import { AuthProvider } from './contexts/authContext'
import Register from './pages/Register'
import { FavoritesProvider } from './contexts/favoritesContext'
import Favorites from './pages/Favorites'
import ProtectedRoute from './components/ProtectedRoute'
import Spinner from './components/Spinner'
import { SettingsProvider } from './contexts/settingsContext'
import Settings from './pages/Settings'

export default function App(){
  return(
    <AuthProvider>
    <SettingsProvider>
    <LocationProvider>
    <FavoritesProvider>   
      <WeatherProvider>
      <BrowserRouter>
      <Routes>
        <Route index element={<Homepage/>}/>
        <Route path="login" element={<Login/>}/>
        <Route path="register" element={<Register />} />
        <Route path="about" element={<About />} />
        <Route path="app" element={<Suspense fallback={<Spinner />}><AppLayout /></Suspense>}/>
        <Route path="favorites" element={
          <ProtectedRoute>
            <Favorites />
          </ProtectedRoute>
        } />
        <Route path="*" element={<p>Page not found</p>} />
        <Route path="settings" element={<Settings />} />
      </Routes>
      </BrowserRouter>
    </WeatherProvider>
    </FavoritesProvider>
    </LocationProvider>
    </SettingsProvider>
    </AuthProvider>
    
  )
}










