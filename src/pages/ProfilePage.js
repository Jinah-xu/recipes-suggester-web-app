import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext'; // ✅ ใช้ custom hook แทน useContext ตรง ๆ

export default function ProfilePage() {
  const { user, setUser } = useUser(); // ✅ ดึงจาก context
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  const handleLogout = () => {
    setUser(null);                // ✅ clear context
    localStorage.removeItem('user'); // ✅ ลบ localStorage ด้วย
    navigate('/');
  };

  if (!user) return null; // ⛔ ป้องกัน flash ก่อน redirect

  return (
    <div style={styles.container}>
      <h2>👤 Welcome, {user.username}!</h2>
      <button onClick={handleLogout} style={styles.logoutButton}>Logout</button>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: '#f9f9f9',
    minHeight: '100vh',
    padding: '40px',
    fontFamily: 'sans-serif',
    textAlign: 'center',
  },
  logoutButton: {
    marginTop: '20px',
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#d14a1f',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};
