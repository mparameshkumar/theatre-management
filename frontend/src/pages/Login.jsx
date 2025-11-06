import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../lib/api'

export default function Login(){
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      navigate('/home')
    }
  }, [navigate])

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!username || !password) {
      setError('Please enter both username and password')
      return
    }

    setIsLoading(true)
    
    try {
      const data = await login(username, password)
      if (data && data.access_token) {
        localStorage.setItem('token', data.access_token)
        // Set a flag to indicate the user is logged in
        localStorage.setItem('isAuthenticated', 'true')
        navigate('/home')
      } else {
        throw new Error('Invalid response from server')
      }
    } catch (err) {
      console.error('Login error:', err)
      setError(err.message || 'Invalid credentials. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen relative overflow-hidden">
      {/* Theatre spotlights */}
      <div className="absolute top-0 left-1/4 w-40 h-40 bg-yellow-300 rounded-full blur-3xl opacity-20 animate-spotlight"></div>
      <div className="absolute top-0 right-1/4 w-40 h-40 bg-yellow-300 rounded-full blur-3xl opacity-20 animate-spotlight" style={{animationDelay: '1s'}}></div>
      
      <div className="relative z-10 w-full max-w-md px-4 animate-slideIn">
        {/* Theatre marquee */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-yellow-300 font-serif mb-2">🎭</h1>
          <h2 className="text-3xl font-bold text-yellow-300 font-serif tracking-wide">Theatre Canteen</h2>
          <p className="text-yellow-100 mt-2">Management System</p>
        </div>

        {/* Theatre curtain top */}
        <div className="h-4 bg-gradient-to-b from-red-900 to-red-800 rounded-t-xl border-t-4 border-yellow-500"></div>
        
        {/* Login form */}
        <form onSubmit={onSubmit} className="bg-gradient-to-br from-red-800 to-red-900 p-8 shadow-2xl border-x-4 border-yellow-500 space-y-6">
          <h3 className="text-2xl font-bold text-yellow-300 text-center font-serif">Enter the Stage</h3>
          
          {error && (
            <div className="bg-red-600 text-white text-sm p-3 rounded-lg border-2 border-red-400 animate-slideIn">
              ⚠️ {error}
            </div>
          )}
          
          <div>
            <label className="text-sm font-semibold text-yellow-300 block mb-2">Username</label>
            <input 
              value={username} 
              onChange={e=>setUsername(e.target.value)} 
              className="w-full border-2 border-yellow-500 rounded-lg px-4 py-3 bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              placeholder="Enter your username"
            />
          </div>
          
          <div>
            <label className="text-sm font-semibold text-yellow-300 block mb-2">Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e=>setPassword(e.target.value)} 
              className="w-full border-2 border-yellow-500 rounded-lg px-4 py-3 bg-gray-900 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              placeholder="Enter your password"
            />
          </div>
          
          <button 
            type="submit" 
            className={`theatre-button w-full px-6 py-4 rounded-lg font-bold text-lg shadow-lg transition-all duration-300 ${
              isLoading 
                ? 'bg-gray-600 cursor-not-allowed' 
                : 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 border-2 border-yellow-400'
            }`}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                <span>Entering...</span>
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <span>🎟️</span>
                <span>Enter Theatre</span>
                <span>🎟️</span>
              </span>
            )}
          </button>
        </form>

        {/* Theatre curtain bottom */}
        <div className="h-4 bg-gradient-to-t from-red-900 to-red-800 rounded-b-xl border-b-4 border-yellow-500"></div>
        
        {/* Stage lights */}
        <div className="flex justify-center gap-4 mt-6">
          <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.3s'}}></div>
          <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.6s'}}></div>
        </div>
      </div>
    </div>
  )
}
