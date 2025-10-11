import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import VideoCarousel from '../components/VideoCarousel';
import { videoAPI } from '../services/api';
import { useAuth } from '../services/auth';

const Home = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [videos, setVideos] = useState([]);
  const [heroVideo, setHeroVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchVideos = async () => {
      try {
        const { data } = await videoAPI.getVideos();
        setVideos(data);
        if (data.length > 0) setHeroVideo(data[0]);
      } catch (err) {
        console.error('Failed to fetch videos');
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, [token, navigate]);

  const categorizeVideos = () => {
    const trending = videos.sort((a, b) => b.views - a.views).slice(0, 10);
    const recent = videos.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate)).slice(0, 10);
    const popular = videos.filter(v => v.views > 100).slice(0, 10);
    return { trending, recent, popular };
  };

  const { trending, recent, popular } = categorizeVideos();

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      {/* Hero Section */}
      {heroVideo && (
        <div className="relative h-screen">
          <div className="absolute inset-0">
            <img 
              src={heroVideo.thumbnail} 
              alt={heroVideo.title}
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </div>
          
          <div className="relative z-10 h-full flex items-center px-8">
            <div className="max-w-2xl pt-20">
              <h1 className="text-white text-6xl font-bold mb-4">{heroVideo.title}</h1>
              <p className="text-gray-300 text-lg mb-6">{heroVideo.description || 'Discover amazing content'}</p>
              <div className="flex space-x-4">
                <button 
                  onClick={() => navigate(`/watch/${heroVideo._id}`)}
                  className="bg-white text-black px-8 py-3 rounded-md font-semibold hover:bg-gray-200 transition flex items-center space-x-2"
                >
                  <span>▶</span>
                  <span>Play</span>
                </button>
                <button className="bg-gray-600 bg-opacity-70 text-white px-8 py-3 rounded-md font-semibold hover:bg-opacity-90 transition">
                  More Info
                </button>
              </div>
              <div className="mt-6 flex items-center space-x-4 text-sm text-gray-400">
                <span className="bg-red-600 px-2 py-1 rounded text-white font-semibold">{heroVideo.resolution}</span>
                <span>{heroVideo.views} views</span>
                <span>•</span>
                <span>By {heroVideo.ownerName}</span>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Video Carousels */}
      <div className="relative z-20 -mt-40 pb-20">
        <VideoCarousel title="Trending Now" videos={trending} />
        <VideoCarousel title="Recently Uploaded" videos={recent} />
        <VideoCarousel title="Popular Videos" videos={popular} />
        <VideoCarousel title="All Videos" videos={videos} />
      </div>
    </div>
  );
};

export default Home;