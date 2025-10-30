// src/components/SearchBox.js
import React, { useState } from 'react';
import { ACTIONS } from '../reducers/tvShowReducer';
import styles from './SearchBox.module.css';

function SearchBox({ query, dispatch }) {
  const [localQuery, setLocalQuery] = useState(query);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({ type: ACTIONS.SET_QUERY, payload: localQuery });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.searchForm}>
      <input
        type="text"
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        placeholder="Bir dizi arayın (örn: 'The Office')"
        // Global `input-base` ve lokal `searchInput` sınıfları
        className={`input-base ${styles.searchInput}`} 
      />
      <button type="submit" className="btn btn-primary">
        Ara
      </button>
    </form>
  );
}

export default SearchBox;