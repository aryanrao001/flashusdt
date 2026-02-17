import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [csrfToken, setCsrfToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  /* ===============================
     FETCH CSRF TOKEN
  ================================ */
  const fetchCsrfToken = async () => {
    try {
      const res = await axios.get(
        `${backendUrl}/api/csrf-token`,
        { withCredentials: true }
      );
      setCsrfToken(res.data.csrfToken);
    } catch (err) {
      console.error("Failed to fetch CSRF token", err);
    }
  };

  /* ===============================
     VERIFY USER (JWT COOKIE)
  ================================ */
  const verifyUser = async () => {
    console.log("hittend");
    try {
      const res = await axios.get(
        `${backendUrl}/api/verify-user`,
        { withCredentials: true , 
          headers:{
            "X-CSRF-Token":csrfToken,
          }
        }
      );
      console.log(res)
      setUser(res.data.user); // { id, username, role }
    } catch (err) {
      setUser(null);
    }
  };

  /* ===============================
     INITIAL LOAD
  ================================ */
  useEffect(() => {
    const init = async () => {
      await fetchCsrfToken();
      await verifyUser();
      setLoading(false);
    };
    init();
  }, []);

  return (
    <AppContext.Provider
      value={{
        csrfToken,
        user,
        loading,
        refreshCsrf: fetchCsrfToken,
        verifyUser,
        setUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};