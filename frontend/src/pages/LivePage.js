import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { liveStreamAPI } from '../services/api';

const LivePage = () => {
  const navigate = useNavigate();
  const [streams, setStreams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStreams = async () => {
      try {
        const { data } = await liveStreamAPI.getLiveStreams();
        setStreams(data);
      } catch (err) {
        console.error('Failed to fetch live streams');
      } finally {
        setLoading(false);
      }
    };
    fetchStreams();
    
    // Refresh every 10 seconds
    const interval = setInterval(fetchStreams, 10000);
    return () => clearInterval(interval);
  }, []);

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
      
      <div className="pt-20 px-8 pb-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-white text-4xl font-bold">Live Streams</h1>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse" />
              <span className="text-gray-400">{streams.length} live now</span>
            </div>
          </div>
          
          {streams.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-gray-400 text-xl mb-4">No live streams at the moment</div>
              <button 
                onClick={() => navigate('/go-live')}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition"
              >
                Start Streaming
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {streams.map((stream) => (
                <div 
                  key={stream._id}
                  onClick={() => navigate(`/watch-live/${stream._id}`)}
                  className="group cursor-pointer bg-gray-900 rounded-lg overflow-hidden hover:scale-105 transition-transform"
                >
                  <div className="relative aspect-video bg-gradient-to-br from-purple-900 to-red-900 flex items-center justify-center">
                    <div className="absolute top-4 left-4 bg-red-600 px-3 py-1 rounded-full flex items-center space-x-2">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      <span className="text-white text-sm font-semibold">LIVE</span>
                    </div>
                    <svg className="w-20 h-20 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 px-3 py-1 rounded">
                      <span className="text-white text-sm">{stream.viewerCount || 0} viewers</span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-semibold text-lg mb-1 truncate">{stream.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">{stream.streamerName}</p>
                    {stream.description && (
                      <p className="text-gray-500 text-xs truncate">{stream.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LivePage;