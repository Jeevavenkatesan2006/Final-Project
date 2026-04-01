import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("USER");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Login function
  const login = (email, password) => {
    // Dummy check – replace with API later
    const stored = JSON.parse(localStorage.getItem("REGISTERED_USERS")) || [];
    const found = stored.find((u) => u.email === email && u.password === password);

    if (!found) return { success: false, message: "Invalid credentials" };

    setUser(found);
    localStorage.setItem("USER", JSON.stringify(found));
    return { success: true };
  };

  // Signup
  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("REGISTERED_USERS")) || [];
    if (users.find((u) => u.email === email))
      return { success: false, message: "Email already exists" };

    const newUser = { name, email, password };
    users.push(newUser);

    localStorage.setItem("REGISTERED_USERS", JSON.stringify(users));
    return { success: true };
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("USER");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
