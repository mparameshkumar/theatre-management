import React from 'react';

export default function Parking() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="text-center">
        {/* Construction SVG */}
        <div className="mb-8">
          <svg
            className="w-48 h-48 mx-auto"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Construction Barrier */}
            <rect x="20" y="140" width="160" height="20" fill="#FFA500" rx="2" />
            <rect x="20" y="140" width="20" height="20" fill="#000000" />
            <rect x="60" y="140" width="20" height="20" fill="#000000" />
            <rect x="100" y="140" width="20" height="20" fill="#000000" />
            <rect x="140" y="140" width="20" height="20" fill="#000000" />
            
            {/* Traffic Cone */}
            <path
              d="M100 60 L120 120 L80 120 Z"
              fill="#FFA500"
            />
            <path
              d="M100 70 L115 110 L85 110 Z"
              fill="#FFFFFF"
              opacity="0.8"
            />
            <ellipse cx="100" cy="120" rx="22" ry="6" fill="#333333" />
            
            {/* Hard Hat */}
            <ellipse cx="140" cy="95" rx="18" ry="5" fill="#444444" />
            <path
              d="M122 95 Q140 70 158 95"
              fill="#FFD700"
              stroke="#FFA500"
              strokeWidth="2"
            />
            <rect x="135" y="85" width="10" height="8" fill="#FFD700" />
            
            {/* Tools - Wrench */}
            <g transform="translate(50, 80)">
              <rect x="0" y="0" width="6" height="30" fill="#888888" rx="1" />
              <circle cx="3" cy="2" r="4" fill="#888888" />
              <circle cx="3" cy="28" r="4" fill="#888888" />
            </g>
            
            {/* Caution Sign */}
            <g transform="translate(30, 40)">
              <polygon
                points="15,0 30,25 0,25"
                fill="#FFD700"
                stroke="#000000"
                strokeWidth="2"
              />
              <text x="15" y="20" fontSize="18" fontWeight="bold" textAnchor="middle" fill="#000000">!</text>
            </g>
          </svg>
        </div>

        {/* Text */}
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Page Under Construction
        </h1>
        <p className="text-lg text-gray-600 mb-2">
          We're working hard to bring you this feature!
        </p>
        <p className="text-sm text-gray-500">
          Please check back soon.
        </p>

        {/* Animated dots */}
        <div className="mt-6 flex justify-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-3 h-3 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
}
