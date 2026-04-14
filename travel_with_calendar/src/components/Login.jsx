import { useRef } from 'react';
import { useAuth } from './../context/context';
import styles from './Login.module.css';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const username = useRef();
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (username.current.value.trim() !== "") {
      login();
      navigate("/form");
    } else {
      alert("Kérlek, írj be egy nevet!");
    }
  };

  return (
    <div className={styles.container}>
      <h2>Bejelentkezés</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Felhasználónév"
          ref={username}
          className={styles.input}
        />
        <input
          type="password"
          placeholder="Jelszó"
          className={styles.input}
        />
        <button type="submit" className={styles.button}>Belépés</button>
      </form>
    </div>
  );
};

export default LoginForm;