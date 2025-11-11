import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('teamflow_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock authentication - in real app, this would call your API
    const mockUser = {
      id: 1,
      name: email === 'admin@teamflow.com' ? 'Admin User' : 'Manali',
      email,
      role: email === 'admin@teamflow.com' ? 'admin' : 'member',
      teamId: email === 'admin@teamflow.com' ? null : 1,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      createdAt: new Date().toISOString()
    };
    
    setUser(mockUser);
    localStorage.setItem('teamflow_user', JSON.stringify(mockUser));
    return { success: true, user: mockUser };
  };

  const register = (userData) => {
    // Mock registration
    const newUser = {
      id: Date.now(),
      ...userData,
      role: 'member',
      teamId: null,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.email}`,
      createdAt: new Date().toISOString()
    };
    
    setUser(newUser);
    localStorage.setItem('teamflow_user', JSON.stringify(newUser));
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('teamflow_user');
  };

  const updateUser = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('teamflow_user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateUser,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};