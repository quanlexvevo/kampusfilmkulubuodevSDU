// src/components/TVList.js
import React from 'react';
import TVCard from './TVCard';
import styles from './TVList.module.css';

const PAGE_SIZE = 6;

function TVList({ shows, currentPage, dispatch }) {
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;
  const currentShows = shows.slice(startIndex, endIndex);

  return (
    <div className={styles.listGrid}>
      {currentShows.map((show) => (
        <TVCard key={show.id} show={show} dispatch={dispatch} />
      ))}
    </div>
  );
}

export default TVList;