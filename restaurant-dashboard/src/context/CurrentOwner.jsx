import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const OwnerContext = createContext();

function CurrentOwner({ children }) {
  const [currentOwner, setCurrentOwner] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refreshOwner() {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/owner/current-user`,
        { withCredentials: true }
      );

      setCurrentOwner(response.data.user);
      return response.data.user;
    } catch (error) {
      setCurrentOwner(null);
      return null;
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refreshOwner();
  }, []);

  return (
    <OwnerContext.Provider
      value={{ currentOwner, setCurrentOwner, loading, refreshOwner }}
    >
      {children}
    </OwnerContext.Provider>
  );
}

export function useOwner() {
  return useContext(OwnerContext);
}

export default CurrentOwner;