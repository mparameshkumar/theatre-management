import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchCanteens } from '../lib/api'

export default function Home(){
  const [canteens, setCanteens] = useState([])
  const navigate = useNavigate()
  useEffect(()=>{ fetchCanteens().then(setCanteens) }, [])

  const cards = [
    { id: 1, title: 'Prathap Delux' },
    { id: 2, title: 'Prathap Non-Delux' },
    { id: 3, title: 'Mini Prathap' },
  ]

  return (
    <div className="min-h-screen">
      {/* Theatre Stage Header */}
      <div className="relative mb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-transparent h-48"></div>
        <div className="relative text-center py-12">
          <h1 className="text-5xl font-bold text-yellow-300 font-serif tracking-wider mb-4 animate-fadeIn">
            🎭 Theatre Canteen Management 🎭
          </h1>
        </div>
      </div>

      {/* Canteen Cards */}
      <div className="grid md:grid-cols-3 gap-6 px-4 max-w-6xl mx-auto">
        {cards.map(c => (
          <div 
            key={c.id} 
            className="theatre-button group relative bg-gradient-to-br from-red-800 to-red-900 border-4 border-yellow-500 rounded-xl shadow-2xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 animate-slideIn"
            onClick={()=>navigate(`/canteen/${c.id}`)}
            style={{animationDelay: `${c.id * 0.1}s`}}
          >
            {/* Spotlight effect */}
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-yellow-300 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            
            {/* Curtain decoration */}
            <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 rounded-t-lg"></div>
            
            <div className="relative z-10">
              <div className="text-6xl text-center mb-4">🎬</div>
              <div className="font-bold text-2xl text-yellow-300 text-center mb-2 font-serif">{c.title}</div>
              <div className="text-sm text-yellow-100 text-center flex items-center justify-center gap-2">
                <span>🎟️</span>
                <span>Open Dashboard</span>
                <span>🎟️</span>
              </div>
            </div>

            {/* Curtain decoration bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 rounded-b-lg"></div>
          </div>
        ))}

        {/* Parking Card */}
        <div 
          className="theatre-button group relative bg-gradient-to-br from-purple-800 to-purple-900 border-4 border-yellow-500 rounded-xl shadow-2xl p-6 cursor-pointer transform transition-all duration-300 hover:scale-105 animate-slideIn"
          onClick={()=>navigate('/parking')}
          style={{animationDelay: '0.4s'}}
        >
          {/* Spotlight effect */}
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-yellow-300 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
          
          {/* Curtain decoration */}
          <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 rounded-t-lg"></div>
          
          <div className="relative z-10">
            <div className="text-6xl text-center mb-4">🚗</div>
            <div className="font-bold text-2xl text-yellow-300 text-center mb-2 font-serif">Parking</div>
            <div className="text-sm text-yellow-100 text-center flex items-center justify-center gap-2">
              <span>🎟️</span>
              <span>Manage Parking</span>
              <span>🎟️</span>
            </div>
          </div>

          {/* Curtain decoration bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-3 bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500 rounded-b-lg"></div>
        </div>
      </div>
    </div>
  )
}
