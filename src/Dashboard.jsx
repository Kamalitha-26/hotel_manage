import React from 'react';

export const Dashboard = () => {
  return (
    <div>
      <h2>Welcome to Kamali's Restaurant</h2>

      <p>
        Enjoy delicious food and a comfortable dining experience.
      </p>

      <h3>Our Specialities</h3>

      <ul style={{ listStyleType: "none" }}>
        <li>🍛 South Indian Meals</li>
        <li>🍜 Chinese Dishes</li>
        <li>🥤 Fresh Juices</li>
        <li>🍨 Desserts</li>
      </ul>
    </div>
  );
};