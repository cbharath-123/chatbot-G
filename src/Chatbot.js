import React, { useState } from 'react';
import { FaBook, FaGavel, FaShieldAlt, FaHandshake, FaEllipsisH, FaImage, FaFileAlt, FaMagic, FaClipboardList, FaEllipsisV } from 'react-icons/fa';
import SplitText from './SplitText';
import ShinyText from './ShinyText';

// Law-related suggestion buttons for law students
const lawSuggestions = [
  { text: 'BGB AT', icon: FaBook },
  { text: 'Strafrecht AT', icon: FaGavel },
  { text: 'Grundrechte', icon: FaShieldAlt },
  { text: 'Schuldrecht AT', icon: FaHandshake },
  { text: 'Mehr...', icon: FaEllipsisH }
];

// General suggestions for common people
const generalSuggestions = [
  { text: 'Create Image', icon: FaImage },
  { text: 'Summarize Text', icon: FaFileAlt },
  { text: 'Surprise Me', icon: FaMagic },
  { text: 'Make a plan', icon: FaClipboardList },
  { text: 'More', icon: FaEllipsisV }
];

function Chatbot() {
  const [selectedMode, setSelectedMode] = useState('law'); // 'law' or 'general'

  const currentSuggestions = selectedMode === 'law' ? lawSuggestions : generalSuggestions;
  return (
    <div className="min-h-screen flex flex-col justify-between" style={{ backgroundColor: '#0c0f1f' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6">
        {/* Left side - Title and icons */}
        <div className="flex items-center gap-4">
          <h1 
            style={{ 
              fontFamily: "'Avenir Next', 'Proxima Nova', 'Poppins', sans-serif",
              fontWeight: 400,
              fontSize: '24px',
              letterSpacing: '0.5px'
            }}
          >
            <ShinyText text="Globonexo AI" speed={3} />
          </h1>
          <button className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-white hover:bg-gray-800">
            <span>☰</span>
          </button>
          <button className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-white hover:bg-gray-800">
            <span>➕</span>
          </button>
        </div>
        
        {/* Right side - Profile and Settings */}
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 rounded-full border border-gray-600 text-white hover:bg-gray-800 flex items-center gap-2">
            <span>👤</span>
            <span>Profile</span>
          </button>
          <button className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-white hover:bg-gray-800">
            <span>⚙️</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 pb-20">
        {/* Title with SplitText Animation */}
        <div className="mb-12">
          <SplitText
            text="What Can Globonexo AI Help You With Today?"
            tag="h2"
            className="text-4xl font-light text-gray-300"
            delay={50}
            duration={0.8}
            ease="power3.out"
            from={{ opacity: 0, y: 50 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.2}
            textAlign="center"
          />
        </div>

        {/* Chat Input Container */}
        <div className="w-full max-w-3xl rounded-2xl p-6 mb-6" style={{ backgroundColor: '#1a1d3a' }}>
          {/* Text Input */}
          <textarea
            className="w-full bg-transparent text-white text-lg outline-none resize-none mb-4"
            placeholder="Ask anything you want..."
            rows="3"
          />
          
          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Mode Selector */}
              <div className="flex gap-2">
                <button 
                  onClick={() => setSelectedMode('law')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    selectedMode === 'law' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  Law Students
                </button>
                <button 
                  onClick={() => setSelectedMode('general')}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    selectedMode === 'general' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  General
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="w-8 h-8 rounded-full hover:bg-gray-700 flex items-center justify-center text-gray-400">
                🎤
              </button>
              <button className="w-8 h-8 rounded-full hover:bg-gray-700 flex items-center justify-center text-gray-400">
                📎
              </button>
              <button 
                className="w-8 h-8 rounded-full flex items-center justify-center text-white" 
                style={{ backgroundColor: '#0b0d19' }}
              >
                ↑
              </button>
            </div>
          </div>
        </div>

        {/* Suggestion Buttons */}
        <div className="flex gap-4 flex-wrap justify-center">
          {currentSuggestions.map((suggestion, index) => {
            const Icon = suggestion.icon;
            return (
              <button 
                key={index}
                className="px-5 py-2.5 rounded-lg text-white hover:bg-gray-700 flex items-center gap-2" 
                style={{ backgroundColor: '#1a1d3a' }}
              >
                <Icon className="text-lg" />
                <span>{suggestion.text}</span>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default Chatbot;
