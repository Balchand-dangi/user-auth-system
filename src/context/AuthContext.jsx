import React, { useState, createContext, useContext } from 'react';

// Simple hash function (for demo only)
const simpleHash = (password) => {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString();
};

// Create Context
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([
    { id: 1, email: 'demo@example.com', password: simpleHash('password123'), name: 'Demo User' }
  ]);

  const register = (email, password, name) => {
    const existingUser = users.find(u => u.email === email);
    if (existingUser) throw new Error('User already exists');
    
    const newUser = { id: Date.now(), email, password: simpleHash(password), name };
    setUsers(prev => [...prev, newUser]);
    setUser({ id: newUser.id, email: newUser.email, name: newUser.name });
    return newUser;
  };

  const login = (email, password) => {
    const foundUser = users.find(u => u.email === email && u.password === simpleHash(password));
    if (!foundUser) throw new Error('Invalid credentials');
    
    setUser({ id: foundUser.id, email: foundUser.email, name: foundUser.name });
    return foundUser;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
