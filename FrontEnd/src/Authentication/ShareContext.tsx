import { useState } from "react";
import MyContext from "./CreatContext";
import LS_USER_KEY from "../Services/Constant";
import Layout from "../Layout/Layout";

export default function App() {
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem(LS_USER_KEY);   
  });

  const [authenticated, setAuthenticated] = useState<boolean>(() => {
    return !!localStorage.getItem(LS_USER_KEY); 
    //change to true or false coz get token may be string|null
  });

  return (
    <MyContext.Provider
      value={{
        authenticated,
        setAuthenticated,
        token,
        setToken,
      }}>
      <Layout />
    </MyContext.Provider>
  );
}