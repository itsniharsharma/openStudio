import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { videoAPI } from '../services/api';  // Fixed: ../services/api (not ../../)

const UploadVideo = () => {
  const [formData, setFormData] = useState({ title: '', video: null });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.video) return setError('Select a video');
    setUploading(true);
    const data = new FormData();
    data.append('title', formData.title);
    data.append('video', formData.video);

    try {
      await videoAPI.upload(data);
      alert('Video uploaded!');  // Or redirect to home
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.msg || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="upload-form max-w-md mx-auto p-4">
      <h2 className="text-2xl mb-4">Upload Video (Supports 5K)</h2>
      {error && <p className="text-red-500">{error}</p>}
      <input
        type="text"
        placeholder="Video Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        className="w-full p-2 mb-2 border"
        required
      />
      <input
        type="file"
        accept="video/*"  // Any video format; S3 handles 5K MP4, etc.
        onChange={(e) => setFormData({ ...formData, video: e.target.files[0] })}
        className="w-full p-2 mb-2 border"
        required
      />
      <button type="submit" disabled={uploading} className="w-full bg-red-600 text-white p-2 rounded">
        {uploading ? 'Uploading...' : 'Upload'}
      </button>
    </form>
  );
};

export default UploadVideo;