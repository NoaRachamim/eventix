
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
// הגדרת ממשק לאובייקט המשתמש שיישמר בקונטקסט
export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role?: string;
  language?: 'he' | 'en';
}
// הגדרת ממשק למצב הקונטקסט
interface AuthContextType {
  user: CurrentUser | null;
  isAuthenticated: boolean;
  login: (userData: CurrentUser) => void;
  logout: () => void;
  loading: boolean;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const login = (userData: CurrentUser) => {
    setUser(userData);
    localStorage.setItem('currentUserData', JSON.stringify(userData));
  };
  const logout = async () => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://localhost:3001/api";
      const logoutEndpoint = `${apiUrl}/users/logout`; // נקודת הקצה החדשה ל-logout
      // שליחת בקשה ל-Backend כדי למחוק את קוקי ה-HttpOnly
      const response = await fetch(logoutEndpoint, {
        method: 'POST',
        credentials: 'include',
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "שגיאה בניתוק מהשרת");
      }
      console.log('Logged out successfully from backend.');
    } catch (error) {
      console.error('Error during logout:', error);
      // נמשיך לנקות את המצב בצד הלקוח גם אם היתה שגיאה בשרת
    } finally {
      setUser(null); // נקה את מצב המשתמש בקונטקסט
      localStorage.removeItem('currentUserData'); // נקה את localStorage
    }
  };
  useEffect(() => {
    try {
      const storedUserData = localStorage.getItem('currentUserData');
      if (storedUserData) {
        setUser(JSON.parse(storedUserData));
      }
    } catch (error) {
      console.error("Failed to parse user data from localStorage", error);
      localStorage.removeItem('currentUserData');
    } finally {
      setLoading(false);
    }
  }, []);
  const contextValue: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    loading
  };
  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
