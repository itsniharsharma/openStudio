import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactPlayer from 'react-player';
import Navbar from '../components/Navbar';
import { videoAPI } from '../services/api';
import { useAuth } from '../services/auth';

const WatchPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [video, setVideo] = useState(null);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const { data } = await videoAPI.getVideoById(id);
        setVideo(data);
      } catch (err) {
        console.error('Failed to fetch video');
      } finally {
        setLoading(false);
      }
    };
    fetchVideo();
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    
    try {
      const { data } = await videoAPI.addComment(id, { text: comment });
      setVideo({ ...video, comments: data });
      setComment('');
    } catch (err) {
      console.error('Failed to add comment');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Video not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      <div className="pt-20 px-8 pb-10">
        <div className="max-w-7xl mx-auto">
          {/* Video Player */}
          <div className="aspect-video bg-black rounded-lg overflow-hidden mb-6">
            <ReactPlayer 
              url={video.videoUrl} 
              controls 
              width="100%" 
              height="100%"
              playing
            />
          </div>
          
          {/* Video Info */}
          <div className="mb-8">
            <h1 className="text-white text-3xl font-bold mb-4">{video.title}</h1>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <span className="text-gray-400">{video.views.toLocaleString()} views</span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-400">{new Date(video.uploadDate).toLocaleDateString()}</span>
                <span className="bg-red-600 px-3 py-1 rounded text-white text-sm font-semibold">{video.resolution}</span>
              </div>
              <div className="flex space-x-2">
                <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-full transition">
                  ὄd Like
                </button>
                <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-full transition">
                  Share
                </button>
              </div>
            </div>
            
            {/* Channel Info */}
            <div className="flex items-center space-x-4 p-4 bg-gray-900 rounded-lg">
              <img 
                src="https://via.placeholder.com/50" 
                alt={video.ownerName}
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <h3 
                  className="text-white font-semibold cursor-pointer hover:text-gray-300"
                  onClick={() => navigate(`/profile/${video.owner}`)}
                >
                  {video.ownerName}
                </h3>
                <p className="text-gray-400 text-sm">Creator</p>
              </div>
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-semibold transition">
                Subscribe
              </button>
            </div>
            
            {/* Description */}
            {video.description && (
              <div className="mt-4 p-4 bg-gray-900 rounded-lg">
                <p className="text-gray-300">{video.description}</p>
              </div>
            )}
          </div>
          
          {/* Comments Section */}
          <div className="bg-gray-900 rounded-lg p-6">
            <h2 className="text-white text-2xl font-semibold mb-6">
              {video.comments?.length || 0} Comments
            </h2>
            
            {/* Add Comment */}
            <form onSubmit={handleAddComment} className="mb-8">
              <div className="flex space-x-4">
                <img 
                  src={user?.avatar || 'https://via.placeholder.com/40'} 
                  alt="You"
                  className="w-10 h-10 rounded-full"
                />
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-transparent border-b border-gray-700 text-white pb-2 focus:outline-none focus:border-white"
                  />
                  <div className="mt-2 flex justify-end space-x-2">
                    <button 
                      type="button"
                      onClick={() => setComment('')}
                      className="text-gray-400 hover:text-white px-4 py-2 rounded transition"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      disabled={!comment.trim()}
                      className="bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-4 py-2 rounded transition"
                    >
                      Comment
                    </button>
                  </div>
                </div>
              </div>
            </form>
            
            {/* Comments List */}
            <div className="space-y-6">
              {video.comments?.map((c, index) => (
                <div key={index} className="flex space-x-4">
                  <img 
                    src="https://via.placeholder.com/40" 
                    alt={c.username}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-white font-semibold">{c.username}</span>
                      <span className="text-gray-500 text-sm">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-300">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WatchPage;