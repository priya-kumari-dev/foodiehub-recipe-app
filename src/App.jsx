import React from 'react'
import Mainroutes from './routes/Mainroutes'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-orange-50 via-white to-red-50 text-gray-800">

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="px-[5%] md:px-[8%] py-8">
        <Mainroutes />
      </main>

    </div>
  )
}

export default App