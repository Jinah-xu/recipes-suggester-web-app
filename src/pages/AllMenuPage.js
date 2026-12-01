// src/pages/AllMenuPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { menuData } from '../data/menuData';
import Navbar from '../components/Navbar';

function AllMenuPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <Navbar />
      <h2 style={styles.title}>🍱 All Recipes</h2>
      <div style={styles.grid}>
        {menuData.map((item) => (
          <div key={item.id} style={styles.card} onClick={() => navigate(`/menu/${item.id}`)}>
            <img src={item.image} alt={item.name} style={styles.image} />
            <h4 style={styles.name}>{item.name}</h4>
            <p style={styles.likes}>{item.thumbsUp} 👍</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { backgroundColor: '#000', color: '#fff', padding: 16, minHeight: '100vh' },
  title: { textAlign: 'center', marginBottom: 20 },
  grid: { display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' },
  card: {
    backgroundColor: '#222',
    borderRadius: 8,
    overflow: 'hidden',
    width: 160,
    cursor: 'pointer',
    textAlign: 'center',
    paddingBottom: 10,
  },
  image: { width: '100%', height: 100, objectFit: 'cover' },
  name: { marginTop: 10 },
  likes: { fontSize: 12, color: '#ccc' },
};

export default AllMenuPage;
