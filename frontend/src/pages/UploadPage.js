import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { videoAPI } from '../services/api';

const UploadPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    title: '', 
    description: '',
    category: 'General',
    resolution: '1080p',
    video: null 
  });
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const resolutions = ['720p', '1080p', '1440p', '2160p (4K)', '4320p (5K)', '8K'];
  const categories = ['General', 'Gaming', 'Music', 'Education', 'Entertainment', 'Sports', 'Technology', 'Vlogs'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.video) return setError('Please select a video file');
    
    setUploading(true);
    setProgress(0);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('category', formData.category);
    data.append('resolution', formData.resolution);
    data.append('video', formData.video);

    try {
      // Simulate upload progress
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 10;
        });
      }, 500);

      await videoAPI.upload(data);
      clearInterval(interval);
      setProgress(100);
      
      setTimeout(() => {
        alert('Video uploaded successfully!');
        navigate('/');
      }, 500);
    } catch (err) {
      setError(err.response?.data?.msg || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      
      <div className="pt-20 px-8 pb-10">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gray-900 rounded-lg p-8">
            <h1 className="text-white text-3xl font-bold mb-6">Upload Video</h1>
            
            {error && (
              <div className="bg-red-900 bg-opacity-50 border border-red-600 text-white p-4 rounded-lg mb-6">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Video File */}
              <div>
                <label className="block text-white font-semibold mb-2">Video File</label>
                <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-red-600 transition">
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => setFormData({ ...formData, video: e.target.files[0] })}
                    className="hidden"
                    id="video-upload"
                    required
                  />
                  <label htmlFor="video-upload" className="cursor-pointer">
                    {formData.video ? (
                      <div className="text-white">
                        <p className="font-semibold">{formData.video.name}</p>
                        <p className="text-sm text-gray-400 mt-2">
                          {(formData.video.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    ) : (
                      <div className="text-gray-400">
                        <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <p className="font-semibold">Click to upload video</p>
                        <p className="text-sm mt-2">Supports up to 5K resolution</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>
              
              {/* Title */}
              <div>
                <label className="block text-white font-semibold mb-2">Title</label>
                <input
                  type="text"
                  placeholder="Enter video title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  required
                />
              </div>
              
              {/* Description */}
              <div>
                <label className="block text-white font-semibold mb-2">Description</label>
                <textarea
                  placeholder="Describe your video"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {/* Resolution */}
                <div>
                  <label className="block text-white font-semibold mb-2">Target Resolution</label>
                  <select
                    value={formData.resolution}
                    onChange={(e) => setFormData({ ...formData, resolution: e.target.value })}
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  >
                    {resolutions.map(res => (
                      <option key={res} value={res}>{res}</option>
                    ))}
                  </select>
                  <p className="text-gray-400 text-xs mt-1">Video will be converted to this resolution</p>
                </div>
                
                {/* Category */}
                <div>
                  <label className="block text-white font-semibold mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Progress Bar */}
              {uploading && (
                <div>
                  <div className="bg-gray-800 rounded-full h-4 overflow-hidden">
                    <div 
                      className="bg-red-600 h-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-gray-400 text-sm text-center mt-2">
                    {progress}% uploaded {progress >= 90 && '- Processing...'}
                  </p>
                </div>
              )}
              
              {/* Submit Button */}
              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={uploading}
                  className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition"
                >
                  {uploading ? 'Uploading...' : 'Upload Video'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="px-8 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;