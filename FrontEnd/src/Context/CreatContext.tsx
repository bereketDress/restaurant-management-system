import { createContext } from "react";

interface IContext {
  authenticated: boolean;// login flag
  token: string | null;

  setAuthenticated: (auth: boolean) => void;
  setToken: (token: string | null) => void;
}

const MyContext = createContext<IContext>({authenticated: false,token: null,

  setAuthenticated: () => {
    throw new Error("setAuthenticated must be inside provider");
  },

  setToken: () => {
    throw new Error("setToken must be inside provider");
  },
});

export default MyContext;