import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { menuData } from '../data/menuData';
import { FaSearch, FaChevronRight } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import { useUser } from '../context/UserContext'; // ✅ ใช้ Context hook

function HomePage() {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [showSidebar, setShowSidebar] = useState(false);
  const [sidebarView, setSidebarView] = useState('main'); // 'main', 'ingredients', 'cuisines'
  const { user } = useUser();

  useEffect(() => {
    setRecipes(menuData);
  }, []);

  return (
    <div style={styles.container}>
      <Navbar onMenuClick={() => {
        setShowSidebar(true);
        setSidebarView('main');
      }} />

      {showSidebar && (
        <div style={styles.sidebar}>
          {sidebarView === 'main' && (
            <>
              <div style={styles.sidebarHeader}>
                <button onClick={() => setShowSidebar(false)} style={styles.closeButton}>×</button>
                <h2 style={styles.sidebarTitle}>RecipeMate</h2>
              </div>
              <hr />
              <div style={styles.searchSection}>
                <input type="text" placeholder="Search..." style={styles.searchInput} />
                <FaSearch />
              </div>
              <hr />
              <div style={styles.menuItem} onClick={() => setSidebarView('ingredients')}>
                <span>Ingredients</span>
                <FaChevronRight color="purple" />
              </div>
              <hr />
              <div style={styles.menuItem} onClick={() => setSidebarView('cuisines')}>
                <span>Cuisines</span>
                <FaChevronRight />
              </div>
              <div
                style={styles.signInLink}
                onClick={() => {
                  setShowSidebar(false);
                  navigate(user ? '/profile' : '/login');
                }}
              >
                {user ? `👤 ${user.username}` : 'sign in'}
              </div>
            </>
          )}

          {sidebarView === 'ingredients' && (
            <>
              <div style={styles.sidebarHeader}>
                <button onClick={() => setSidebarView('main')} style={styles.closeButton}>←</button>
                <h2 style={styles.sidebarTitle}>Ingredients</h2>
              </div>
              {['Beef', 'Pork', 'Seafood', 'Chicken', 'Vegetarian'].map((item) => (
                <div key={item} style={styles.menuItem}>{item}</div>
              ))}
            </>
          )}

          {sidebarView === 'cuisines' && (
            <>
              <div style={styles.sidebarHeader}>
                <button onClick={() => setSidebarView('main')} style={styles.closeButton}>←</button>
                <h2 style={styles.sidebarTitle}>Cuisines</h2>
              </div>
              {['Thai Recipes', 'Japanese Recipes', 'Korean Recipes', 'Chinese Recipes', 'Western Recipes'].map((item) => (
                <div key={item} style={styles.menuItem}>{item}</div>
              ))}
            </>
          )}
        </div>
      )}

      <h1 style={styles.appTitle}>🍽️ RecipeMate</h1>

      <div style={styles.gridRow}>
        {recipes.map((recipe) => (
          <Link
            key={recipe.id}
            to={`/menu/${recipe.id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div style={styles.recipeCard}>
              <img src={recipe.image} alt={recipe.name} style={styles.recipeImage} />
              <div style={styles.cardOverlay}>
                <h4 style={styles.cardText}>{recipe.name}</h4>
                <p style={styles.votes}>{recipe.thumbsUp} 👍</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: '#000',
    color: '#fff',
    minHeight: '100vh',
    padding: '10px',
    fontFamily: 'sans-serif',
    position: 'relative',
  },
  appTitle: {
    textAlign: 'center',
    marginTop: '10px',
    fontSize: '24px',
  },
  gridRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    justifyContent: 'center',
  },
  recipeCard: {
    width: '150px',
    position: 'relative',
  },
  recipeImage: {
    width: '100%',
    height: '100px',
    objectFit: 'cover',
    borderRadius: '6px',
  },
  cardOverlay: {
    position: 'absolute',
    bottom: '6px',
    left: '8px',
    color: '#fff',
  },
  cardText: {
    fontSize: '14px',
    fontWeight: 'bold',
  },
  votes: {
    fontSize: '12px',
    marginTop: '2px',
  },
  sidebar: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '280px',
    height: '100%',
    backgroundColor: '#ddd',
    zIndex: 1000,
    padding: '16px',
    boxShadow: '2px 0 5px rgba(0,0,0,0.5)',
    display: 'flex',
    flexDirection: 'column',
  },
  sidebarHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sidebarTitle: {
    margin: 0,
    fontSize: '18px',
    fontWeight: 'bold',
  },
  closeButton: {
    fontSize: '20px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  searchSection: {
    margin: '20px 0',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  searchInput: {
    flex: 1,
    padding: '6px',
    borderRadius: '6px',
    border: '1px solid #ccc',
  },
  menuItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 0',
    fontWeight: 'bold',
    fontSize: '16px',
    borderBottom: '1px solid #bbb',
    cursor: 'pointer',
  },
  signInLink: {
    marginTop: 'auto',
    textAlign: 'right',
    fontSize: '14px',
    cursor: 'pointer',
  },
};

export default HomePage;
