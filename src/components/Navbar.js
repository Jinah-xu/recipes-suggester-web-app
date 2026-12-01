// Navbar.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBars, FaUser } from 'react-icons/fa';
import { useUser } from '../context/UserContext'; // ✅ ใช้ useUser() hook

function Navbar({ onMenuClick }) {
  const navigate = useNavigate();
  const { user } = useUser(); // ✅ ดึง user จาก useUser hook

  const handleProfileClick = () => {
    if (user?.username) {
      navigate('/profile');
    } else {
      navigate('/login');
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <FaBars style={styles.icon} onClick={onMenuClick} />
        <span style={styles.logo}>RecipeMate</span>
      </div>
      <div style={styles.right}>
        <FaUser style={styles.icon} onClick={handleProfileClick} />
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    position: 'relative',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 20px',
    backgroundColor: 'transparent',
    color: '#fff',
    zIndex: 100,
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logo: {
    fontSize: '20px',
    fontWeight: 'bold',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  icon: {
    cursor: 'pointer',
    fontSize: '18px',
  },
};

export default Navbar;
