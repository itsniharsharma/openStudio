import React, { useState, useEffect } from 'react';
import { videoAPI } from '../services/api';  // Fixed: ../services/api (not ../../)
import VideoPlayer from './VideoPlayer';

const VideoGrid = () => {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const { data } = await videoAPI.getVideos();
        setVideos(data);
      } catch (err) {
        console.error('Failed to fetch videos');
      }
    };
    fetchVideos();
  }, []);

  return (
    <div className="video-grid p-4">  {/* Tailwind: grid grid-cols-1 md:grid-cols-3 gap-4 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {videos.map((video) => (
          <div key={video._id} className="video-card bg-gray-800 p-4 rounded cursor-pointer" onClick={() => setSelectedVideo(video.videoUrl)}>
            <h3 className="text-white">{video.title}</h3>
            <p className="text-gray-400">Click to play</p>
          </div>
        ))}
      </div>
      {selectedVideo && (
        <div className="player-modal mt-8">  {/* Full-screen modal for player */}
          <VideoPlayer url={selectedVideo} />
          <button onClick={() => setSelectedVideo(null)} className="bg-red-600 text-white p-2 mt-2">Close</button>
        </div>
      )}
    </div>
  );
};

export default VideoGrid;