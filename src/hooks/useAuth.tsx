import { useState, useEffect, createContext, useContext } from "react";
import { 
  getCurrentUser, 
  setCurrentUser, 
  getUserByEmail, 
  verifyPassword, 
  createUser,
  initializeDefaultAdmin,
  type LocalUser
} from "@/lib/localStorage";

interface AuthContextType {
  user: LocalUser | null;
  session: LocalUser | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error?: any }>;
  signIn: (email: string, password: string) => Promise<{ error?: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize default admin user if needed
    initializeDefaultAdmin();
    
    // Check for existing session
    const currentUser = getCurrentUser();
    setUser(currentUser);
    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      // Check if user already exists
      const existingUser = getUserByEmail(email);
      if (existingUser) {
        return { error: { message: "User with this email already exists" } };
      }

      // Create new user
      const newUser = createUser(email, password, fullName, 'employee');
      setCurrentUser(newUser);
      setUser(newUser);
      
      return { error: null };
    } catch (error: any) {
      return { error: { message: error.message || "Failed to create account" } };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const user = getUserByEmail(email);
      
      if (!user) {
        return { error: { message: "Invalid email or password" } };
      }

      if (!verifyPassword(email, password)) {
        return { error: { message: "Invalid email or password" } };
      }

      setCurrentUser(user);
      setUser(user);
      
      return { error: null };
    } catch (error: any) {
      return { error: { message: error.message || "Failed to sign in" } };
    }
  };

  const signOut = async () => {
    setCurrentUser(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      session: user,
      loading,
      signUp,
      signIn,
      signOut
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};