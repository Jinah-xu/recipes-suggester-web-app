import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/UserContext'; // ✅ ใช้ custom hook

function SignupPage() {
  const navigate = useNavigate();
  const { setUser } = useUser(); // ✅ ใช้ context ผ่าน custom hook

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = (e) => {
    e.preventDefault();

    const newUser = { username: email, name, password };

    // ⛔ ป้องกันการสมัครซ้ำ (optional)
    const existing = localStorage.getItem('user');
    if (existing) {
      alert('An account already exists. Please log in.');
      return;
    }

    localStorage.setItem('user', JSON.stringify(newUser));
    alert('Signup successful! Please login.');
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSignup} style={styles.formBox}>
        <label style={styles.label}>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>Sign Up</button>

        <div style={styles.linkWrapper}>
          <Link to="/login" style={styles.link}>Already have an account? Sign Up</Link>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#fff',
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

export default SignupPage;
