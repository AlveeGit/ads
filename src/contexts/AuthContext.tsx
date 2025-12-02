import React, { createContext, useContext, useState, useCallback } from "react";

interface User {
  id: string;
  email: string;
  role: "admin" | "advertiser";
  name: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (
    email: string,
    password: string,
    role: "admin" | "advertiser"
  ) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for development
const MOCK_USERS = [
  {
    id: "1",
    email: "admin@example.com",
    password: "admin123",
    role: "admin" as const,
    name: "Admin User",
  },
  {
    id: "2",
    email: "advertiser@example.com",
    password: "advertiser123",
    role: "advertiser" as const,
    name: "Advertiser User",
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Mock login function
  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockUser = MOCK_USERS.find(
        (u) => u.email === email && u.password === password
      );

      if (!mockUser) {
        throw new Error("Invalid email or password");
      }

      const { password: _, ...userWithoutPassword } = mockUser;
      setUser(userWithoutPassword);

      // Store auth state in localStorage
      localStorage.setItem("mockAuthUser", JSON.stringify(userWithoutPassword));
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Mock logout function
  const logout = useCallback(async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      setUser(null);
      localStorage.removeItem("mockAuthUser");
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Mock register function
  const register = useCallback(
    async (email: string, password: string, role: "admin" | "advertiser") => {
      setLoading(true);
      setError(null);

      try {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Check if user already exists
        if (MOCK_USERS.some((u) => u.email === email)) {
          throw new Error("User already exists");
        }

        const newUser: User = {
          id: Date.now().toString(),
          email,
          role,
          name: email.split("@")[0],
        };

        // In a real app, we would save this to a database
        MOCK_USERS.push({ ...newUser, password });

        setUser(newUser);
        localStorage.setItem("mockAuthUser", JSON.stringify(newUser));
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Check for stored auth state on mount
  React.useEffect(() => {
    const storedUser = localStorage.getItem("mockAuthUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        error,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
 