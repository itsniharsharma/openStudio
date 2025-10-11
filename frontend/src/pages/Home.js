import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import VideoGrid from '../components/VideoGrid';  // Correct
import { useAuth } from '../services/auth';  // Correct for pages/

const Home = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  if (!token) {
    navigate('/login');
    return null;
  }

  return (
    <div className="home bg-black min-h-screen text-white p-4">
      <header className="flex justify-between items-center mb-4">
        <h1 className="text-3xl">VideoStreamApp</h1>
        <div>
          <Link to="/upload" className="bg-red-600 px-4 py-2 rounded mr-2 text-white">Upload Video</Link>
          <button onClick={logout} className="bg-gray-600 px-4 py-2 rounded text-white">Logout</button>
        </div>
      </header>
      <VideoGrid />
    </div>
  );
};

export default Home;