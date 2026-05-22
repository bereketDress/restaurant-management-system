import { useContext, useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import MyContext from "../Authentication/CreatContext";
import { loginService, signupService } from "../Services/LoginService";
import LS_USER_KEY from "../Services/Constant";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();
  const { setAuthenticated, setToken } = useContext(MyContext);

  const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const res = isLogin ?
        await loginService(form.email, form.password) 
        : await signupService(form.name, form.email, form.password);
      if (!res.success) {
        alert(res.data.message);
        return;
      }

      if (isLogin) {
        const token = res.data;// grab jwt token
        setAuthenticated(true);
        setToken(token);
        localStorage.setItem(LS_USER_KEY, token);
        navigate("/");
      } else {
        alert("Signup successful!");
        setIsLogin(true);
        setForm({ name: "", email: "", password: "" });
      }
    } catch (error) {
      console.log(error);
      alert("Failed");
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <h1>{isLogin ? "Login" : "Signup"}</h1>

      {!isLogin && (
        <input
          className="border-2"
          placeholder="Name"
          name="name"
          value={form.name}
          onChange={onChangeHandler}
          autoComplete="name"
        />
      )}

      <input
        className="border-2"
        placeholder="Email"
        name="email"
        value={form.email}
        onChange={onChangeHandler}
        autoComplete="email"
      />

      <input
        className="border-2"
        type="password"
        placeholder="Password"
        name="password"
        value={form.password}
        onChange={onChangeHandler}
        autoComplete={isLogin ? "current-password" : "new-password"}
      />
      <button className="border-2 rounded" 
      onClick={handleSubmit} >{isLogin ? "Login" : "Signup"}
      </button>
      <p
        onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Create account" : "Already have account?"}
      </p>
    </div>
  );
}