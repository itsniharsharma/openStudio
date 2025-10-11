import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Home from './pages/Home';
import UploadPage from './pages/UploadPage';
import WatchPage from './pages/WatchPage';
import ProfilePage from './pages/ProfilePage';
import LivePage from './pages/LivePage';
import GoLivePage from './pages/GoLivePage';
import WatchLivePage from './pages/WatchLivePage';
import { AuthProvider } from './services/auth';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/watch/:id" element={<WatchPage />} />
          <Route path="/profile/:userId" element={<ProfilePage />} />
          <Route path="/live" element={<LivePage />} />
          <Route path="/go-live" element={<GoLivePage />} />
          <Route path="/watch-live/:id" element={<WatchLivePage />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;