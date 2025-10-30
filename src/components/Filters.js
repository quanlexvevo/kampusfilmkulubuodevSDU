// src/components/Filters.js
import React from 'react';
import styles from './Filters.module.css';

function Filters() {
  return (
    <div className={styles.filterBar}>
      <select name="genre" className="input-base">
        <option value="">Türe Göre Filtrele</option>
        <option value="Drama">Drama</option>
        <option value="Comedy">Comedy</option>
        <option value="Action">Action</option>
      </select>
      <select name="language" className="input-base">
        <option value="">Dile Göre Filtrele</option>
        <option value="English">English</option>
        <option value="Turkish">Turkish</option>
      </select>
      <input 
        type="number" 
        min="0" 
        max="10" 
        step="0.1" 
        placeholder="Min Puan (örn: 7.5)"
        className="input-base"
      />
    </div>
  );
}

export default Filters;