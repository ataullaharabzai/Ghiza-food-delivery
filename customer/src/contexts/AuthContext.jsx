import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const UserContext = createContext();

function AuthContext({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getUser() {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/auth/current-user`,
          {
            withCredentials: true,
          }
        );

        console.log("Current user found ✅:", response.data);

        setCurrentUser(response.data.user);
      } catch (error) {
        console.log(
          "Failed to get current user:",
          error.response?.data?.message
        );

        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    }

    getUser();
  }, []);

  return (
    <UserContext.Provider value={{ currentUser, setCurrentUser, loading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useAuth() {
  return useContext(UserContext);
}

export default AuthContext;