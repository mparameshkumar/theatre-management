import React from 'react';

export default function TheatreAlert({ isOpen, onClose, title, message, type = 'info' }) {
  if (!isOpen) return null;

  const typeStyles = {
    success: {
      bg: 'bg-gradient-to-br from-green-500 to-green-700',
      icon: '🎭',
      border: 'border-green-400'
    },
    error: {
      bg: 'bg-gradient-to-br from-red-600 to-red-800',
      icon: '🎪',
      border: 'border-red-400'
    },
    info: {
      bg: 'bg-gradient-to-br from-purple-600 to-purple-800',
      icon: '🎬',
      border: 'border-purple-400'
    }
  };

  const style = typeStyles[type] || typeStyles.info;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm animate-fadeIn">
      <div className="relative animate-slideIn">
        {/* Theatre curtain top */}
        <div className="absolute -top-6 left-0 right-0 h-6 bg-gradient-to-b from-red-900 to-red-700 rounded-t-lg border-t-4 border-yellow-500"></div>
        
        {/* Main alert box */}
        <div className={`${style.bg} ${style.border} border-4 rounded-lg shadow-2xl p-6 min-w-[320px] max-w-md transform transition-all`}>
          {/* Spotlight effect */}
          <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-32 h-32 bg-yellow-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>
          
          {/* Icon */}
          <div className="text-6xl text-center mb-4 animate-bounce">
            {style.icon}
          </div>
          
          {/* Title */}
          <h3 className="text-2xl font-bold text-center text-white mb-3 font-serif tracking-wide">
            {title}
          </h3>
          
          {/* Message */}
          <p className="text-center text-gray-100 mb-6 leading-relaxed">
            {message}
          </p>
          
          {/* Button */}
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 font-bold py-3 px-6 rounded-lg shadow-lg transform transition-all hover:scale-105 hover:shadow-2xl active:scale-95"
          >
            <span className="flex items-center justify-center gap-2">
              <span>🎟️</span>
              <span>Got it!</span>
            </span>
          </button>
        </div>
        
        {/* Theatre curtain bottom */}
        <div className="absolute -bottom-6 left-0 right-0 h-6 bg-gradient-to-t from-red-900 to-red-700 rounded-b-lg border-b-4 border-yellow-500"></div>
        
        {/* Stage lights */}
        <div className="absolute -left-4 top-1/2 w-8 h-8 bg-yellow-400 rounded-full blur-sm opacity-50 animate-pulse"></div>
        <div className="absolute -right-4 top-1/2 w-8 h-8 bg-yellow-400 rounded-full blur-sm opacity-50 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>
    </div>
  );
}
