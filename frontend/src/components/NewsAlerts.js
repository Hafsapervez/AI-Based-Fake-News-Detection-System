// NewsAlerts.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import './NewsAlerts.css';

const NewsAlerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(
          `https://newsapi.org/v2/top-headlines?country=us&pageSize=5&apiKey=8ded19c4a09549668b9bdd3cdeebf281`
        );
        setAlerts(res.data.articles);
      } catch (err) {
        console.error("Error fetching news alerts:", err);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="alerts-section">
      <h3> 🌐 Real-Time News Alerts</h3>
      <ul className="alerts-list">
        {alerts.map((item, index) => (
          <motion.li
            className="alert-item"
            key={index}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
          >
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              {item.title}
            </a>
          </motion.li>
        ))}
      </ul>
    </div>
  );
};

export default NewsAlerts;

