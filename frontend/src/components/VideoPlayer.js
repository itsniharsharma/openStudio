import React, { useState } from 'react';
import ReactPlayer from 'react-player';

const VideoPlayer = ({ url }) => {
  const [playbackRate, setPlaybackRate] = useState(1);
  const speeds = [0.5, 1, 1.5, 2];  // Speed up/down options

  return (
    <div className="video-player-container">  {/* Add Tailwind classes for Netflix-style: e.g., bg-black */}
      <ReactPlayer
        url={url}
        controls
        playing
        playbackRate={playbackRate}
        width="100%"
        height="500px"  // Adjustable for 5K (browser handles rescaling)
        config={{
          file: {
            attributes: { controlsList: 'nodownload' }  // Prevent direct download
          }
        }}
      />
      <div className="speed-controls mt-2 flex justify-center space-x-2">
        {speeds.map((speed) => (
          <button
            key={speed}
            onClick={() => setPlaybackRate(speed)}
            className={`px-3 py-1 rounded ${playbackRate === speed ? 'bg-red-600' : 'bg-gray-600'} text-white`}
          >
            {speed}x
          </button>
        ))}
      </div>
    </div>
  );
};

export default VideoPlayer;