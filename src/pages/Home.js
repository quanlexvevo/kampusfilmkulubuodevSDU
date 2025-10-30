// src/pages/Home.js
import React, { useEffect, useReducer } from 'react';
import axios from 'axios';
import { tvShowReducer, initialState, ACTIONS } from '../reducers/tvShowReducer';
import SearchBox from '../components/SearchBox';
import TVList from '../components/TVList';
import WatchlistPanel from '../components/WatchlistPanel';
import Pagination from '../components/Pagination';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Filters from '../components/Filters';
import styles from './Home.module.css'; // CSS Modülünü import et

const API_URL = 'https://api.tvmaze.com/search/shows?q=';

function Home() {
  const [state, dispatch] = useReducer(tvShowReducer, initialState);

  const {
    isLoading, isError, data, query, watchlist, currentPage, totalPages,
  } = state;

  // ... (useEffect ve diğer fonksiyonlar aynı kalır) ...
  useEffect(() => {
    if (!query) {
      dispatch({ type: ACTIONS.FETCH_SUCCESS, payload: [] });
      return;
    }
    dispatch({ type: ACTIONS.FETCH_INIT });
    const fetchData = async () => {
      try {
        const result = await axios(`${API_URL}${query}`);
        const shows = result.data.map(item => item.show);
        dispatch({ type: ACTIONS.FETCH_SUCCESS, payload: shows });
      } catch (error) {
        dispatch({ type: ACTIONS.FETCH_FAILURE });
      }
    };
    fetchData();
  }, [query]);

  const handleRetry = () => {
    dispatch({ type: ACTIONS.SET_QUERY, payload: state.query || 'friends' });
  };

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (isError) {
      return <ErrorMessage onRetry={handleRetry} />;
    }
    if (data.length === 0 && !isLoading) {
      return <div className="empty-state">Aradığınız kriterlere uygun dizi bulunamadı.</div>;
    }
    return (
      <>
        <TVList
          shows={data}
          currentPage={currentPage}
          dispatch={dispatch}
        />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          dispatch={dispatch}
        />
      </>
    );
  };

  return (
    // `container` (global) ve `homeLayout` (lokal) sınıflarını birleştir
    <div className={`container ${styles.homeLayout}`}>
      <div className={styles.mainContent}>
        <SearchBox query={query} dispatch={dispatch} />
        <Filters />
        {renderContent()}
      </div>
      
      <WatchlistPanel watchlist={watchlist} dispatch={dispatch} />
    </div>
  );
}

export default Home;