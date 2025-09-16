import React from 'react'
import { FaBars, FaUserCircle } from 'react-icons/fa';
import { IoMdInformationCircle } from 'react-icons/io';
const Home = () => {
  return (
    <>
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="h-screen w-screen bg-green-100 rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-green-700 p-4 text-white flex items-center justify-between">
          <h1 className="text-lg font-bold text-wrap">AI Crop Recommendation</h1>
          <div className="flex items-center space-x-1">
            <FaUserCircle className="text-2xl cursor-pointer" />
            <span className="text-sm">Profile</span>
          </div>
        </div>

        {/* Search */}
        <div className="p-4">
          <input
            type="text"
            placeholder="Search Soil..."
            className="w-full p-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Form Section */}
        <div className="px-4 pb-6">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold">Enter Soil Parameters</h2>
            <IoMdInformationCircle className="text-xl text-gray-600" />
          </div>

          {/* Area Input */}
          <input
            type="text"
            placeholder="Area"
            className="w-full mb-3 p-2 rounded-md border focus:outline-none"
          />

          {/* pH Level Dropdown */}
          <select className="w-full mb-3 p-2 rounded-md border bg-white focus:outline-none">
            <option value="">Select pH Level</option>
            <option value="acidic">Acidic</option>
            <option value="neutral">Neutral</option>
            <option value="alkaline">Alkaline</option>
          </select>

          {/* NPK Ratio Dropdown */}
          <select className="w-full mb-5 p-2 rounded-md border bg-white focus:outline-none">
            <option value="">Select NPK Ratio</option>
            <option value="low">Low</option>
            <option value="balanced">Balanced</option>
            <option value="high">High</option>
          </select>

          {/* Button */}
          <button className="w-full bg-green-700 text-white py-2 rounded-md hover:bg-green-800 transition">
            Get recommendation
          </button>
        </div>
      </div>
    </div>

    </>
  )
}

export default Home