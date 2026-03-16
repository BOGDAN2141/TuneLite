import React, { useState } from "react";
import { auth } from "../firebaseConfig";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom"; // ✅ Импорт навигации

const Auth = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate(); // ✅ Хук для навигации

  const handleAuth = async (e) => {
    e.preventDefault(); // ✅ Предотвращаем перезагрузку формы
    
    try {
      let userCredential;
      if (isLogin) {          
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      }
      
      setUser(userCredential.user);
      navigate("/music"); // ✅ ✅ ✅ РЕДИРЕКТ НА MUSIC ПОСЛЕ ВХОДА!
      
    } catch (err) {
      console.error("Auth error:", err);
      setError(err.message.replace("Firebase: ", ""));
    }
  };

  return (        
    <div className="auth-container">
      <h2>{isLogin ? "Войти" : "Зарегистрироваться"}</h2>
      {error && <p className="error">⚠️ {error}</p>} 
      
      <form onSubmit={handleAuth}> {/* ✅ Оборачиваем в form */}
        <input
          type="email"
          placeholder="Email"
          value={email}       
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"         
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
        />
        <button type="submit" className="auth-btn">
          {isLogin ? "Войти" : "Зарегистрироваться"}
        </button>
      </form>
      
      <p onClick={() => { setIsLogin(!isLogin); setError(""); }} className="toggle-auth">
        {isLogin ? "Нет аккаунта? Зарегистрироваться" : "Уже есть аккаунт? Войти"}  
      </p>
    </div>
  );
};

export default Auth;