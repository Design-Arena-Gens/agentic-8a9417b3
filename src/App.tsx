import { useState, useEffect } from 'react'
import './App.css'
import { Sun, Moon, Users, Calendar, Trophy, MapPin } from 'lucide-react'

function App() {
  const [viewAngle, setViewAngle] = useState(0)
  const [selectedSection, setSelectedSection] = useState<string | null>(null)
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setViewAngle((prev) => (prev + 0.5) % 360)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const stadiumSections = [
    { id: 'north', name: 'North Stand', capacity: 15000, color: 'bg-blue-600' },
    { id: 'south', name: 'South Stand', capacity: 15000, color: 'bg-blue-700' },
    { id: 'east', name: 'East Stand', capacity: 12000, color: 'bg-blue-500' },
    { id: 'west', name: 'West Stand', capacity: 12000, color: 'bg-blue-800' },
    { id: 'vip', name: 'VIP Section', capacity: 3000, color: 'bg-amber-500' },
  ]

  const upcomingMatches = [
    { date: '2025-10-28', home: 'FC Stadium', away: 'United FC', time: '15:00' },
    { date: '2025-11-05', home: 'FC Stadium', away: 'City Rangers', time: '18:30' },
    { date: '2025-11-12', home: 'FC Stadium', away: 'Athletic Club', time: '20:00' },
  ]

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-green-50 to-blue-50 text-gray-900'} transition-colors duration-300`}>
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trophy className="w-10 h-10" />
              <div>
                <h1 className="text-3xl font-bold">Grand Stadium Arena</h1>
                <p className="text-blue-100 text-sm">Home of Champions</p>
              </div>
            </div>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-3 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-all"
            >
              {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Stadium Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 transition-all hover:shadow-xl`}>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Capacity</p>
                <p className="text-2xl font-bold">57,000</p>
              </div>
            </div>
          </div>

          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 transition-all hover:shadow-xl`}>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <MapPin className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Location</p>
                <p className="text-2xl font-bold">Downtown</p>
              </div>
            </div>
          </div>

          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 transition-all hover:shadow-xl`}>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-100 rounded-lg">
                <Trophy className="w-8 h-8 text-amber-600" />
              </div>
              <div>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Opened</p>
                <p className="text-2xl font-bold">2020</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stadium Visualization */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-2xl p-8 mb-8`}>
          <h2 className="text-2xl font-bold mb-6 text-center">Stadium Layout</h2>
          
          <div className="relative w-full max-w-4xl mx-auto aspect-square">
            {/* Outer Stadium Structure */}
            <div 
              className="absolute inset-0 rounded-full border-8 border-gray-300"
              style={{
                transform: `perspective(1000px) rotateX(${Math.sin(viewAngle * Math.PI / 180) * 10}deg) rotateY(${viewAngle}deg)`,
                transition: 'transform 0.05s linear'
              }}
            >
              {/* Stadium Sections */}
              <div className="absolute inset-8 rounded-full overflow-hidden">
                {/* North Stand */}
                <div 
                  className={`absolute top-0 left-1/4 right-1/4 h-1/4 ${stadiumSections[0].color} cursor-pointer transition-all hover:opacity-80 flex items-center justify-center`}
                  onClick={() => setSelectedSection('north')}
                  style={{ clipPath: 'polygon(0% 0%, 100% 0%, 90% 100%, 10% 100%)' }}
                >
                  <span className="text-white font-bold text-sm">NORTH</span>
                </div>

                {/* South Stand */}
                <div 
                  className={`absolute bottom-0 left-1/4 right-1/4 h-1/4 ${stadiumSections[1].color} cursor-pointer transition-all hover:opacity-80 flex items-center justify-center`}
                  onClick={() => setSelectedSection('south')}
                  style={{ clipPath: 'polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%)' }}
                >
                  <span className="text-white font-bold text-sm">SOUTH</span>
                </div>

                {/* East Stand */}
                <div 
                  className={`absolute right-0 top-1/4 bottom-1/4 w-1/4 ${stadiumSections[2].color} cursor-pointer transition-all hover:opacity-80 flex items-center justify-center`}
                  onClick={() => setSelectedSection('east')}
                  style={{ clipPath: 'polygon(0% 10%, 100% 0%, 100% 100%, 0% 90%)' }}
                >
                  <span className="text-white font-bold text-sm transform rotate-90">EAST</span>
                </div>

                {/* West Stand */}
                <div 
                  className={`absolute left-0 top-1/4 bottom-1/4 w-1/4 ${stadiumSections[3].color} cursor-pointer transition-all hover:opacity-80 flex items-center justify-center`}
                  onClick={() => setSelectedSection('west')}
                  style={{ clipPath: 'polygon(0% 0%, 100% 10%, 100% 90%, 0% 100%)' }}
                >
                  <span className="text-white font-bold text-sm transform -rotate-90">WEST</span>
                </div>

                {/* Football Pitch */}
                <div className="absolute inset-1/4 bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-inner">
                  <div className="absolute inset-4 border-4 border-white border-opacity-50 rounded-lg">
                    {/* Center Circle */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-4 border-white border-opacity-50 rounded-full"></div>
                    {/* Center Spot */}
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full"></div>
                    {/* Halfway Line */}
                    <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-white bg-opacity-50"></div>
                    {/* Penalty Areas */}
                    <div className="absolute top-1/3 left-0 w-1/4 h-1/3 border-4 border-white border-opacity-50 border-l-0"></div>
                    <div className="absolute top-1/3 right-0 w-1/4 h-1/3 border-4 border-white border-opacity-50 border-r-0"></div>
                  </div>
                </div>

                {/* VIP Section Indicator */}
                <div 
                  className={`absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 px-4 py-2 ${stadiumSections[4].color} rounded-full cursor-pointer transition-all hover:scale-110 shadow-lg`}
                  onClick={() => setSelectedSection('vip')}
                >
                  <span className="text-white font-bold text-xs">VIP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section Info */}
          {selectedSection && (
            <div className={`mt-6 p-6 ${isDarkMode ? 'bg-gray-700' : 'bg-blue-50'} rounded-lg`}>
              <h3 className="text-xl font-bold mb-2">
                {stadiumSections.find(s => s.id === selectedSection)?.name}
              </h3>
              <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Capacity: {stadiumSections.find(s => s.id === selectedSection)?.capacity.toLocaleString()} seats
              </p>
              <button
                onClick={() => setSelectedSection(null)}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>

        {/* Upcoming Matches */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8`}>
          <div className="flex items-center gap-3 mb-6">
            <Calendar className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold">Upcoming Matches</h2>
          </div>
          
          <div className="space-y-4">
            {upcomingMatches.map((match, index) => (
              <div 
                key={index}
                className={`${isDarkMode ? 'bg-gray-700' : 'bg-gradient-to-r from-blue-50 to-green-50'} rounded-lg p-6 transition-all hover:shadow-md`}
              >
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`${isDarkMode ? 'bg-gray-600' : 'bg-white'} rounded-lg p-3 text-center min-w-20`}>
                      <p className="text-sm font-semibold text-blue-600">{new Date(match.date).toLocaleDateString('en-US', { month: 'short' })}</p>
                      <p className="text-2xl font-bold">{new Date(match.date).getDate()}</p>
                    </div>
                    <div>
                      <p className="text-lg font-bold">{match.home} vs {match.away}</p>
                      <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Kick-off: {match.time}</p>
                    </div>
                  </div>
                  <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    Buy Tickets
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stadium Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 text-center`}>
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🏟️</span>
            </div>
            <h3 className="font-bold mb-2">Modern Design</h3>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>State-of-the-art architecture</p>
          </div>

          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 text-center`}>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🌱</span>
            </div>
            <h3 className="font-bold mb-2">Eco-Friendly</h3>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Solar powered facilities</p>
          </div>

          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 text-center`}>
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📱</span>
            </div>
            <h3 className="font-bold mb-2">Smart Stadium</h3>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Digital experience throughout</p>
          </div>

          <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-6 text-center`}>
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🍔</span>
            </div>
            <h3 className="font-bold mb-2">Premium Dining</h3>
            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>World-class restaurants</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`${isDarkMode ? 'bg-gray-800' : 'bg-gray-900'} text-white mt-16 py-8`}>
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© 2025 Grand Stadium Arena. All rights reserved.</p>
          <p className="text-gray-500 text-sm mt-2">Experience the future of football</p>
        </div>
      </footer>
    </div>
  )
}

export default App
