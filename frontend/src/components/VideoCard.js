import React from 'react';
import { useNavigate } from 'react-router-dom';

const VideoCard = ({ video }) => {
  const navigate = useNavigate();

  const formatViews = (views) => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}K`;
    return views;
  };

  const formatDate = (date) => {
    const diff = Date.now() - new Date(date).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
  };

  return (
    <div 
      onClick={() => navigate(`/watch/${video._id}`)}
      className="group cursor-pointer transition-transform duration-300 hover:scale-105"
    >
      <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-800">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover group-hover:opacity-80 transition"
        />
        <div className="absolute top-2 right-2 bg-black bg-opacity-80 px-2 py-1 rounded text-xs text-white">
          {video.resolution}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-4">
          <div>
            <h3 className="text-white font-semibold text-lg">{video.title}</h3>
            <p className="text-gray-300 text-sm">{formatViews(video.views)} views</p>
          </div>
        </div>
      </div>
      <div className="mt-2">
        <h3 className="text-white font-medium truncate">{video.title}</h3>
        <p className="text-gray-400 text-sm">{video.ownerName}</p>
        <p className="text-gray-500 text-xs">{formatViews(video.views)} views • {formatDate(video.uploadDate)}</p>
      </div>
    </div>
  );
};

export default VideoCard;