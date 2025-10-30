// src/components/Pagination.js
import React from 'react';
import { ACTIONS } from '../reducers/tvShowReducer';
import styles from './Pagination.module.css';

function Pagination({ currentPage, totalPages, dispatch }) {
  const goToPage = (page) => {
    dispatch({ type: ACTIONS.SET_PAGE, payload: page });
  };

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  if (totalPages <= 1) return null;

  return (
    <nav className={styles.paginationNav}>
      <button 
        onClick={() => goToPage(1)} 
        disabled={!hasPrev}
        className={`btn ${styles.navButton}`}
      >
        İlk
      </button>
      <button 
        onClick={() => goToPage(currentPage - 1)} 
        disabled={!hasPrev}
        className={`btn ${styles.navButton}`}
      >
        Geri
      </button>
      
      <span className={styles.pageInfo}>
        Sayfa {currentPage} / {totalPages}
      </span>
      
      <button 
        onClick={() => goToPage(currentPage + 1)} 
        disabled={!hasNext}
        className={`btn ${styles.navButton}`}
      >
        İleri
      </button>
      <button 
        onClick={() => goToPage(totalPages)} 
        disabled={!hasNext}
        className={`btn ${styles.navButton}`}
      >
        Son
      </button>
    </nav>
  );
}

export default Pagination;