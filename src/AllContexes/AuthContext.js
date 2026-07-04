import React, { createContext, useContext, useState } from "react";

// 1. Create context
const AuthContext = createContext();

// 2. Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    name: "John Doe",
    role: "admin" // "admin", "manager", "clinician", "auditor"
  });

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Custom hook to use the AuthContext
export const useAuth = () => useContext(AuthContext);
