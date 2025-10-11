import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../services/auth';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${searchQuery}`);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-gradient-to-b from-black to-transparent z-50 px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <Link to="/" className="text-red-600 text-3xl font-bold tracking-wider">
            STREAMFLIX
          </Link>
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="text-white hover:text-gray-300 transition">Home</Link>
            <Link to="/live" className="text-white hover:text-gray-300 transition">Live Streams</Link>
            <Link to="/browse" className="text-white hover:text-gray-300 transition">Browse</Link>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <form onSubmit={handleSearch} className="hidden md:block">
            <input
              type="text"
              placeholder="Search videos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-gray-800 text-white px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </form>
          
          <Link to="/upload" className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition">
            Upload
          </Link>
          
          <Link to="/go-live" className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition">
            Go Live
          </Link>
          
          {user && (
            <div className="relative group">
              <Link to={`/profile/${user.id}`} className="flex items-center space-x-2">
                <img 
                  src={user.avatar || 'https://via.placeholder.com/40'} 
                  alt="Profile" 
                  className="w-10 h-10 rounded-full border-2 border-gray-700"
                />
              </Link>
              <div className="absolute right-0 mt-2 w-48 bg-gray-900 rounded-md shadow-lg hidden group-hover:block">
                <Link to={`/profile/${user.id}`} className="block px-4 py-2 text-white hover:bg-gray-800">Profile</Link>
                <Link to="/settings" className="block px-4 py-2 text-white hover:bg-gray-800">Settings</Link>
                <button onClick={logout} className="w-full text-left px-4 py-2 text-white hover:bg-gray-800">
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;