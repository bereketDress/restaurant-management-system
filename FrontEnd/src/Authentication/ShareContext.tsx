import { useEffect, useState } from "react";
import MyContext from "./CreatContext";
import LS_USER_KEY from "../Services/Constant";
import Layout from "../Layout/Layout";

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem(LS_USER_KEY);

    if (storedToken) {
      setToken(storedToken);
      setAuthenticated(true);
    }
  }, []);

  return (
    <MyContext.Provider
      value={{
        authenticated,
        setAuthenticated,
        token,
        setToken,
      }}
    >
      <Layout />
    </MyContext.Provider>
  );
}