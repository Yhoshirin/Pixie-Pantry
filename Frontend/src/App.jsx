import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Register from './pages/Register'
import './styles/global.css'
import Login from './pages/Login'
import PixieOrgins from './pages/PixieOrgins'
import AllRecipes from './pages/Allrecipes'
import RecipeDetail from './pages/RecipeDetail'
import About from './pages/About'
import PantryView from './pages/PantryView'
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";
import Profile from './pages/Profile'
import Favorites from './pages/Favorites'
import NotFound from './pages/NotFound'
import AdminOnlyRoute from "./components/AdminonlyRoute";
import NewRecipe from "./pages/NewRecipe";
import ReportsControl from "./pages/ReportsControl";
import UsersControl from "./pages/UsersControl";
import EditarReceta from './pages/EditarReceta'




function App() {
  return (
    <div className="page-wrapper">
      <Router>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={ <PublicOnlyRoute><Register /></PublicOnlyRoute>} />
            <Route path="/login" element={ <PublicOnlyRoute><Login /></PublicOnlyRoute>} />
            <Route path="/pixie" element={<PixieOrgins />} />
            <Route path="/recipes" element={<AllRecipes />} />
            <Route path="/receta/:id" element={<RecipeDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/mypantries" element={<ProtectedRoute><PantryView /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/favorites" element={<ProtectedRoute><Favorites/></ProtectedRoute>} />
            <Route path="/*" element={<NotFound/>} />
            <Route path="/admin/new-recipe" element={<AdminOnlyRoute> <NewRecipe /></AdminOnlyRoute>} />
            <Route path="/admin/reports" element={ <AdminOnlyRoute><ReportsControl /></AdminOnlyRoute>} />
            <Route path="/admin/users" element={ <AdminOnlyRoute><UsersControl /></AdminOnlyRoute>} />
            <Route path="/admin/recetas/:id/editar" element={<AdminOnlyRoute><EditarReceta /></AdminOnlyRoute>} />

          </Routes>
        </main>
        <Footer />
      </Router>
    </div>
  )
}

export default App
