import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import VideoCard from '../components/VideoCard';
import { profileAPI } from '../services/api';
import { useAuth } from '../services/auth';

const ProfilePage = () => {
  const { userId } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await profileAPI.getProfile(userId);
        setProfile(data.user);
        setVideos(data.videos);
      } catch (err) {
        console.error('Failed to fetch profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [userId]);

  const handleFollow = async () => {
    try {
      await profileAPI.followUser(userId);
      // Update UI
      alert('Followed successfully!');
    } catch (err) {
      console.error('Failed to follow');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading...</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Profile not found</div>
      </div>
    );
  }

  const isOwnProfile = currentUser?.id === userId;

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      <div className="pt-20 px-8 pb-10">
        <div className="max-w-7xl mx-auto">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-purple-900 to-red-900 rounded-lg p-8 mb-8">
            <div className="flex items-center space-x-6">
              <img 
                src={profile.avatar || 'https://via.placeholder.com/150'} 
                alt={profile.username}
                className="w-32 h-32 rounded-full border-4 border-white"
              />
              <div className="flex-1">
                <h1 className="text-white text-4xl font-bold mb-2">{profile.username}</h1>
                <p className="text-gray-300 mb-4">{profile.bio || 'No bio yet'}</p>
                <div className="flex items-center space-x-6 text-sm text-gray-300">
                  <div>
                    <span className="font-semibold text-white">{videos.length}</span> Videos
                  </div>
                  <div>
                    <span className="font-semibold text-white">{profile.followers?.length || 0}</span> Followers
                  </div>
                  <div>
                    <span className="font-semibold text-white">{profile.following?.length || 0}</span> Following
                  </div>
                </div>
              </div>
              {!isOwnProfile && (
                <button 
                  onClick={handleFollow}
                  className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold transition"
                >
                  Follow
                </button>
              )}
              {isOwnProfile && (
                <button className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-full font-semibold transition">
                  Edit Profile
                </button>
              )}
            </div>
          </div>
          
          {/* Videos Grid */}
          <div>
            <h2 className="text-white text-2xl font-semibold mb-6">Uploaded Videos</h2>
            {videos.length === 0 ? (
              <div className="text-gray-400 text-center py-20">
                No videos uploaded yet
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {videos.map((video) => (
                  <VideoCard key={video._id} video={video} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;