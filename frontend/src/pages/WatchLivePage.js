import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { liveStreamAPI } from '../services/api';
import { useAuth } from '../services/auth';
import io from 'socket.io-client';

const WatchLivePage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [stream, setStream] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewers, setViewers] = useState(0);
  
  const videoRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    const fetchStream = async () => {
      try {
        const { data } = await liveStreamAPI.getStreamById(id);
        setStream(data);
        setViewers(data.viewerCount || 0);
        
        // Join stream
        await liveStreamAPI.joinStream(id);
        
        // Connect to WebSocket
        const socket = io(process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000');
        socketRef.current = socket;
        
        socket.emit('join-stream', { streamId: data.streamId, userId: user.id });
        
        socket.on('user-joined', () => {
          setViewers(prev => prev + 1);
        });
        
        socket.on('user-left', () => {
          setViewers(prev => Math.max(0, prev - 1));
        });
        
      } catch (err) {
        console.error('Failed to fetch stream');
      } finally {
        setLoading(false);
      }
    };
    
    fetchStream();
    
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [id, user.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading stream...</div>
      </div>
    );
  }

  if (!stream || !stream.isLive) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-white text-2xl mb-4">This stream has ended</div>
          <button 
            onClick={() => window.location.href = '/live'}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Browse Live Streams
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      <div className="pt-20 px-8 pb-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {/* Video Player */}
              <div className="aspect-video bg-gradient-to-br from-purple-900 to-red-900 rounded-lg overflow-hidden mb-4 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-24 h-24 text-white opacity-50 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <p className="text-white text-lg">WebRTC Stream</p>
                  <p className="text-gray-400 text-sm mt-2">Live video streaming in progress</p>
                </div>
              </div>
              
              {/* Stream Info */}
              <div className="bg-gray-900 rounded-lg p-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-2 bg-red-600 px-3 py-1 rounded-full">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    <span className="text-white text-sm font-semibold">LIVE</span>
                  </div>
                  <span className="text-white font-semibold">{viewers} viewers</span>
                </div>
                
                <h1 className="text-white text-2xl font-bold mb-2">{stream.title}</h1>
                <p className="text-gray-400 mb-4">{stream.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img 
                      src="https://via.placeholder.com/50" 
                      alt={stream.streamerName}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h3 className="text-white font-semibold">{stream.streamerName}</h3>
                      <p className="text-gray-400 text-sm">Streamer</p>
                    </div>
                  </div>
                  <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition">
                    Follow
                  </button>
                </div>
              </div>
            </div>
            
            {/* Live Chat */}
            <div className="bg-gray-900 rounded-lg p-4">
              <h3 className="text-white font-semibold mb-4">Live Chat</h3>
              <div className="bg-gray-800 rounded-lg p-4 h-96 overflow-y-auto mb-4">
                <div className="text-gray-400 text-center py-8">
                  <p className="text-sm">Chat feature coming soon!</p>
                  <p className="text-xs mt-2">Connect with other viewers in real-time</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  placeholder="Send a message..."
                  className="flex-1 bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchLivePage;