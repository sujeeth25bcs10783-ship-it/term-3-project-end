import { createContext, useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('mindvault_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse stored user', e);
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // For demo purposes, we accept any email/password
    if (!email || !password) {
      throw new Error('Please enter email and password');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    const mockUser = {
      uid: email,
      email: email,
      displayName: email.split('@')[0],
      metadata: { creationTime: new Date().toISOString() }
    };
    
    localStorage.setItem('mindvault_user', JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  }, []);

  const signup = useCallback(async (email, password, displayName) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    if (!email || !password) {
      throw new Error('Please enter email and password');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    const mockUser = {
      uid: email,
      email: email,
      displayName: displayName || email.split('@')[0],
      metadata: { creationTime: new Date().toISOString() }
    };
    
    localStorage.setItem('mindvault_user', JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  }, []);

  const logout = useCallback(async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    localStorage.removeItem('mindvault_user');
    setUser(null);
  }, []);

  const updateUserProfile = useCallback(async (profileData) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    if (!user) throw new Error('Not logged in');
    
    const updatedUser = { ...user, ...profileData };
    localStorage.setItem('mindvault_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  }, [user]);

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    updateUserProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
