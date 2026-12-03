import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const authUser = await authService.getCurrentUser();
          setUser(authUser.user);
        }
      } catch (error) {
        console.error('Failed to authenticate user', error);
      } finally {
        setLoading(false);
      }
    };
    initAuth();
  }, []);

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    localStorage.setItem('token', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    try {
      const profile = await authService.getCurrentUser();
      setUser(profile.user);
      return profile.user;
    } catch {
      setUser(data.user);
      return data.user;
    }
  };

  const register = async (userData) => {
    const data = await authService.register(userData);
    localStorage.setItem('token', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    setUser(data.user);
  };

  const updateProfile = async (profileData) => {
    const data = await authService.updateProfile(profileData);
    setUser(data.user);
    return data.user;
  };

  const toggleWishlist = async (productId) => {
    const data = await authService.toggleWishlist(productId);
    setUser((prev) => (prev ? { ...prev, wishlist: data.wishlist } : prev));
    return data;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, toggleWishlist, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
