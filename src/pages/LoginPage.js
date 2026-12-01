import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext'; // ✅ ใช้ useUser hook ที่เราจะสร้างไว้

function LoginPage() {
  const navigate = useNavigate();
  const { setUser } = useUser(); // ✅ ใช้ context hook ที่สะดวกกว่า useContext ตรง ๆ

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem('user'));

    if (savedUser && savedUser.username === username && savedUser.password === password) {
      setUser({ username }); // ✅ บันทึกลง context
      alert('Login successful!');
      navigate('/');
    } else {
      alert('Incorrect username or password!');
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Sign In</h2>
      <form onSubmit={handleLogin} style={styles.formBox}>
        <label style={styles.label}>Email</label>
        <input
          type="text"
          placeholder="Value"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          placeholder="Value"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>Sign In</button>

        <div style={styles.linkWrapper}>
          <a href="/signup" style={styles.link}>Don’t have an account? Sign Up</a>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#fff',
  },
  title: {
    fontSize: '22px',
    fontWeight: 'bold',
    marginBottom: '16px',
    color: '#333',
  },
  formBox: {
    border: '1px solid #eee',
    borderRadius: '8px',
    padding: '30px',
    width: '280px',
    boxShadow: '0 0 10px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '6px',
    fontSize: '14px',
    color: '#333',
  },
  input: {
    padding: '8px',
    marginBottom: '16px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    fontSize: '14px',
  },
  button: {
    padding: '10px',
    backgroundColor: '#000',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    marginBottom: '12px',
  },
  linkWrapper: {
    textAlign: 'center',
  },
  link: {
    fontSize: '12px',
    color: '#333',
    textDecoration: 'underline',
  },
};

export default LoginPage;
