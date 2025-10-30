// src/components/WatchlistPanel.js
import React from 'react';
import { ACTIONS } from '../reducers/tvShowReducer';
import { Link } from 'react-router-dom';
import styles from './WatchlistPanel.module.css';

function WatchlistPanel({ watchlist, dispatch }) {
  const handleRemove = (id) => {
    dispatch({ type: ACTIONS.REMOVE_WATCHLIST, payload: { id } });
  };

  const handleClear = () => {
    dispatch({ type: ACTIONS.CLEAR_WATCHLIST });
  };

  return (
    <aside className={styles.panel}>
      <h3 className={styles.panelTitle}>
        🎬 Gösterime Girecekler ({watchlist.length})
      </h3>
      {watchlist.length === 0 ? (
        <p className={styles.emptyMessage}>
          Listeniz boş.
        </p>
      ) : (
        <>
          <ul className={styles.list}>
            {watchlist.map((show) => (
              <li key={show.id} className={styles.listItem}>
                <Link to={`/show/${show.id}`}>{show.name}</Link>
                <button 
                  onClick={() => handleRemove(show.id)} 
                  className={styles.removeButton}
                  title="Listeden kaldır"
                >
                  &times;
                </button>
              </li>
            ))}
          </ul>
          <button 
            onClick={handleClear} 
            className="btn btn-danger"
            style={{width: '100%'}} /* Bu butonu tam genişlik yapalım */
          >
            Listeyi Temizle
          </button>
        </>
      )}
    </aside>
  );
}

export default WatchlistPanel;