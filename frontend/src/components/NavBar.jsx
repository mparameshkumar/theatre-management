import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function NavBar(){
  const navigate = useNavigate()
  const token = localStorage.getItem('token')
  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }
  return (
    <nav className="relative bg-gradient-to-r from-red-900 via-red-800 to-red-900 border-b-4 border-yellow-500 shadow-2xl">
      {/* Theatre curtain top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500"></div>
      
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-3 text-yellow-300 hover:text-yellow-200 transition-colors group">
          <span className="text-3xl group-hover:scale-110 transition-transform">🎭</span>
          <span className="font-bold text-xl font-serif tracking-wide">Theatre Canteen</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link 
            to="/home" 
            className="theatre-button text-yellow-300 hover:text-yellow-100 font-semibold px-4 py-2 rounded-lg border-2 border-yellow-500 hover:border-yellow-400 transition-all flex items-center gap-2"
          >
            <span>🏠</span>
            <span>Home</span>
          </Link>
          {token && (
            <button 
              onClick={logout} 
              className="theatre-button bg-red-700 hover:bg-red-600 text-yellow-300 font-semibold px-4 py-2 rounded-lg border-2 border-yellow-500 transition-all flex items-center gap-2"
            >
              <span>🚪</span>
              <span>Logout</span>
            </button>
          )}
        </div>
      </div>
      
      {/* Theatre curtain bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500"></div>
    </nav>
  )
}
