// src/pages/MenuDetailPage.js
import React from 'react';
import { useParams } from 'react-router-dom';
import { menuData } from '../data/menuData';
import Navbar from '../components/Navbar';

function MenuDetailPage() {
  const { id } = useParams();
  const recipe = menuData.find((item) => item.id === parseInt(id));

  if (!recipe) return <div style={{ color: 'white', padding: 20 }}>Not Found</div>;

  return (
    <div style={{ backgroundColor: '#000', color: '#fff', padding: 20, minHeight: '100vh' }}>
      <Navbar />
      <img src={recipe.image} alt={recipe.name} style={{ width: '100%', maxHeight: 300, objectFit: 'cover', borderRadius: 10 }} />
      <h2>{recipe.name}</h2>
      <p>{recipe.description}</p>
      <p>❤️ {recipe.thumbsUp} likes</p>

      <h3>Ingredients</h3>
      <ul>
        {recipe.ingredients.map((i, idx) => <li key={idx}>{i}</li>)}
      </ul>

      <h3>Steps</h3>
      {recipe.steps.map((s, idx) => (
        <div key={idx}>
          <strong>Step {idx + 1}</strong>
          <p>{s}</p>
        </div>
      ))}
    </div>
  );
}

export default MenuDetailPage;
