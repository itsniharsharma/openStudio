  import React, { useState } from 'react';
  import { useNavigate } from 'react-router-dom';
  import { authAPI } from '../../services/api';  // Fixed: ../../ for nested Auth/
  import { useAuth } from '../../services/auth';  // Fixed: ../../ for nested Auth/

  const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const { data } = await authAPI.login(formData);
        login(data.token);
        navigate('/');
      } catch (err) {
        setError(err.response?.data?.msg || 'Login failed');
      }
    };

    return (
      <form onSubmit={handleSubmit} className="login-form max-w-md mx-auto p-4">
        <h2 className="text-2xl mb-4">Login</h2>
        {error && <p className="text-red-500">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full p-2 mb-2 border"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="w-full p-2 mb-2 border"
          required
        />
        <button type="submit" className="w-full bg-red-600 text-white p-2 rounded">Login</button>
      </form>
    );
  };

  export default Login;
  