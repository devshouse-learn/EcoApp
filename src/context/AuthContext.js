import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar usuario del localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('ecoapp_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = (email, password) => {
    // Validar credenciales
    const users = JSON.parse(localStorage.getItem('ecoapp_users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('ecoapp_user', JSON.stringify(foundUser));
      return { success: true };
    }
    return { success: false, error: 'Email o contraseña incorrectos' };
  };

  const register = (name, email, password, confirmPassword) => {
    if (password !== confirmPassword) {
      return { success: false, error: 'Las contraseñas no coinciden' };
    }

    const users = JSON.parse(localStorage.getItem('ecoapp_users') || '[]');
    const userExists = users.some(u => u.email === email);
    
    if (userExists) {
      return { success: false, error: 'Este email ya está registrado' };
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      createdAt: new Date().toISOString(),
      ecoScore: 0,
      level: 1
    };

    users.push(newUser);
    localStorage.setItem('ecoapp_users', JSON.stringify(users));
    setUser(newUser);
    localStorage.setItem('ecoapp_user', JSON.stringify(newUser));
    return { success: true };
  };

  const loginAsGuest = () => {
    const guestUser = {
      id: `guest_${Date.now()}`,
      name: 'Invitado',
      email: 'invitado@ecoapp.local',
      isGuest: true,
      createdAt: new Date().toISOString(),
      ecoScore: 0,
      level: 1
    };
    setUser(guestUser);
    localStorage.setItem('ecoapp_user', JSON.stringify(guestUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ecoapp_user');
  };

  const updateUserScore = (newScore) => {
    if (user) {
      const updatedUser = {
        ...user,
        ecoScore: newScore,
        level: Math.floor(newScore / 100) + 1
      };
      setUser(updatedUser);
      if (!user.isGuest) {
        localStorage.setItem('ecoapp_user', JSON.stringify(updatedUser));
        // Actualizar en la lista de usuarios
        const users = JSON.parse(localStorage.getItem('ecoapp_users') || '[]');
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
          users[userIndex] = updatedUser;
          localStorage.setItem('ecoapp_users', JSON.stringify(users));
        }
      }
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      register,
      loginAsGuest,
      logout,
      updateUserScore
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};
