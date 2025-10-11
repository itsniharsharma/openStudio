import React, { useRef } from 'react';
import VideoCard from './VideoCard';

const VideoCarousel = ({ title, videos }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!videos || videos.length === 0) return null;

  return (
    <div className="mb-10">
      <h2 className="text-white text-2xl font-semibold mb-4 px-8">{title}</h2>
      <div className="relative group">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-80 text-white p-2 rounded-r-md opacity-0 group-hover:opacity-100 transition"
        >
          ‹
        </button>
        
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto space-x-4 px-8 scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {videos.map((video) => (
            <div key={video._id} className="flex-shrink-0 w-80">
              <VideoCard video={video} />
            </div>
          ))}
        </div>
        
        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black bg-opacity-50 hover:bg-opacity-80 text-white p-2 rounded-l-md opacity-0 group-hover:opacity-100 transition"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default VideoCarousel;