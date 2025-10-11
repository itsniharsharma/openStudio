import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { liveStreamAPI } from '../services/api';
import { useAuth } from '../services/auth';
import io from 'socket.io-client';

const GoLivePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [streamData, setStreamData] = useState({ title: '', description: '' });
  const [isLive, setIsLive] = useState(false);
  const [streamId, setStreamId] = useState(null);
  const [viewers, setViewers] = useState(0);
  const [error, setError] = useState('');
  
  const videoRef = useRef(null);
  const socketRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  const startStream = async () => {
    if (!streamData.title.trim()) {
      setError('Please enter a stream title');
      return;
    }

    try {
      // Create stream in database
      const { data } = await liveStreamAPI.createStream(streamData);
      setStreamId(data._id);
      
      // Get user media
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1920, height: 1080 }, 
        audio: true 
      });
      
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      // Connect to WebSocket
      const socket = io(process.env.REACT_APP_API_URL?.replace('/api', '') || 'http://localhost:5000');
      socketRef.current = socket;
      
      socket.emit('join-stream', { streamId: data.streamId, userId: user.id });
      
      socket.on('user-joined', ({ userId }) => {
        setViewers(prev => prev + 1);
      });
      
      socket.on('user-left', () => {
        setViewers(prev => Math.max(0, prev - 1));
      });
      
      setIsLive(true);
    } catch (err) {
      console.error('Failed to start stream:', err);
      setError('Failed to start stream. Please check camera/microphone permissions.');
    }
  };

  const endStream = async () => {
    try {
      if (streamId) {
        await liveStreamAPI.endStream(streamId);
      }
      
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
      
      setIsLive(false);
      navigate('/live');
    } catch (err) {
      console.error('Failed to end stream');
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      <div className="pt-20 px-8 pb-10">
        <div className="max-w-5xl mx-auto">
          {!isLive ? (
            <div className="bg-gray-900 rounded-lg p-8">
              <h1 className="text-white text-3xl font-bold mb-6">Start Live Stream</h1>
              
              {error && (
                <div className="bg-red-900 bg-opacity-50 border border-red-600 text-white p-4 rounded-lg mb-6">
                  {error}
                </div>
              )}
              
              <div className="space-y-6">
                <div>
                  <label className="block text-white font-semibold mb-2">Stream Title</label>
                  <input
                    type="text"
                    placeholder="What's your stream about?"
                    value={streamData.title}
                    onChange={(e) => setStreamData({ ...streamData, title: e.target.value })}
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
                
                <div>
                  <label className="block text-white font-semibold mb-2">Description (Optional)</label>
                  <textarea
                    placeholder="Tell viewers what to expect"
                    value={streamData.description}
                    onChange={(e) => setStreamData({ ...streamData, description: e.target.value })}
                    rows={3}
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>
                
                <div className="bg-gray-800 p-6 rounded-lg">
                  <h3 className="text-white font-semibold mb-3">Before you start:</h3>
                  <ul className="text-gray-400 space-y-2">
                    <li className="flex items-start space-x-2">
                      <span>•</span>
                      <span>Make sure your camera and microphone are connected</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span>•</span>
                      <span>Grant browser permissions when prompted</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <span>•</span>
                      <span>Ensure you have a stable internet connection</span>
                    </li>
                  </ul>
                </div>
                
                <button
                  onClick={startStream}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white py-4 rounded-lg font-semibold text-lg transition"
                >
                  Go Live
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="bg-gray-900 rounded-lg p-6 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 bg-red-600 px-4 py-2 rounded-full">
                      <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                      <span className="text-white font-semibold">LIVE</span>
                    </div>
                    <div className="text-white">
                      <span className="font-semibold">{viewers}</span> viewers
                    </div>
                  </div>
                  <button
                    onClick={endStream}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition"
                  >
                    End Stream
                  </button>
                </div>
              </div>
              
              <div className="aspect-video bg-black rounded-lg overflow-hidden">
                <video 
                  ref={videoRef}
                  autoPlay 
                  muted 
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="mt-4 bg-gray-900 rounded-lg p-4">
                <h3 className="text-white font-semibold mb-2">{streamData.title}</h3>
                <p className="text-gray-400 text-sm">{streamData.description}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GoLivePage;