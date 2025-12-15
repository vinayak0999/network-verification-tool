import React, { useState } from 'react';
import VideoPlayer from './VideoPlayer';
import { TEST_DATA } from './data';

export default function App() {
  const [started, setStarted] = useState(false);

  // PAGE 1: START SCREEN
  if (!started) {
    return (
      <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
        {/* Animated background elements with bright colors */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse-slow"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Content */}
        <div className="relative h-screen flex flex-col items-center justify-center px-4 animate-fade-in">
          <div className="text-center space-y-8 max-w-3xl">
            {/* Colorful Icon */}
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-500/50 animate-slide-up transform hover:scale-110 transition-transform">
                  <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="absolute -inset-3 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-3xl blur-xl opacity-60 animate-pulse-slow"></div>
              </div>
            </div>

            {/* Title with Bold Colors */}
            <h1 className="text-6xl md:text-8xl font-black text-white leading-tight animate-slide-up drop-shadow-2xl">
              Network Verification Tool
            </h1>

            {/* Subtitle with Bright Background */}
            <div className="bg-white/20 backdrop-blur-md border-2 border-white/40 rounded-2xl p-6 animate-slide-up shadow-2xl" style={{ animationDelay: '0.1s' }}>
              <p className="text-2xl md:text-3xl text-white font-bold">
                🚀 Test Google Drive Video Playback
              </p>
              <p className="text-lg text-white/90 mt-2">
                Verify your network connectivity instantly
              </p>
            </div>

            {/* Colorful CTA Button */}
            <div className="pt-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <button
                onClick={() => setStarted(true)}
                className="group relative px-12 py-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white text-2xl font-black rounded-2xl shadow-2xl shadow-blue-500/50 hover:shadow-cyan-400/70 transition-all duration-300 hover:scale-110 overflow-hidden border-4 border-white/30"
              >
                <span className="relative z-10 flex items-center gap-3">
                  ▶ START VIDEO TEST
                  <svg className="w-8 h-8 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>

            {/* Colorful Feature Badges */}
            <div className="flex flex-wrap justify-center gap-4 pt-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="px-6 py-3 bg-green-400 rounded-full text-gray-900 text-base font-bold shadow-lg">
                ✓ No Installation
              </div>
              <div className="px-6 py-3 bg-yellow-400 rounded-full text-gray-900 text-base font-bold shadow-lg">
                ✓ Instant Results
              </div>
              <div className="px-6 py-3 bg-orange-400 rounded-full text-gray-900 text-base font-bold shadow-lg">
                ✓ Network Check
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PAGE 2: VIDEO GRID
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 relative overflow-hidden">
      {/* Background decoration with bright colors */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="relative h-screen flex flex-col p-6 animate-fade-in">
        {/* Colorful Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/30 shadow-2xl">
          <div>
            <h2 className="text-5xl font-black text-white mb-2 drop-shadow-lg">
              🎬 Network Video Test
            </h2>
            <p className="text-white/90 text-lg font-semibold">Split-screen playback • {TEST_DATA.length} sources</p>
          </div>
          <button
            onClick={() => setStarted(false)}
            className="group px-8 py-4 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 rounded-2xl text-white font-bold text-lg flex items-center gap-3 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-white/30"
          >
            <svg className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset Test
          </button>
        </div>

        {/* Side-by-Side Video Players with Colorful Cards */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          {TEST_DATA.map((item, index) => (
            <div
              key={item.id}
              className="bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-md border-4 border-white/40 rounded-3xl p-6 shadow-2xl hover:shadow-cyan-400/50 transition-all duration-300 hover:scale-105 flex flex-col"
            >
              <VideoPlayer src={item.url} title={item.prompt} />
            </div>
          ))}
        </div>

        {/* Footer Info with Vibrant Colors */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full text-gray-900 font-bold text-lg shadow-xl">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            ⚡ If videos fail to load, your network may be blocking Google Drive
          </div>
        </div>
      </div>
    </div>
  );
}
