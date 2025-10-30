// src/components/TVCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { ACTIONS } from '../reducers/tvShowReducer';
import styles from './TVCard.module.css'; // CSS Modülünü import et

// HTML'i temizleyen yardımcı fonksiyon
const stripHtml = (html) => {
  if (!html) return "";
  let doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || "";
}

function TVCard({ show, dispatch }) {
  const { id, name, image, rating, language, genres, summary } = show;
  // TVMaze'in varsayılan "resim yok" posteri
  const placeholderImage = 'https://static.tvmaze.com/images/no-img/no-img-portrait-text.png';

  const handleAddWatchlist = (e) => {
    e.stopPropagation(); // Link'e tıklamayı engelle (gerekirse)
    dispatch({ type: ACTIONS.ADD_WATCHLIST, payload: show });
  };

  return (
    <article className={styles.card}>
      <div className={styles.cardImageWrapper}>
        <img 
          // Poster yoksa 'original' kullan, o da yoksa placeholder kullan
          src={image?.original || image?.medium || placeholderImage} 
          alt={name} 
          className={styles.cardImage}
        />
      </div>
      
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{name}</h3>
        
        <div className={styles.cardInfo}>
          <span>Dil: {language || 'N/A'}</span>
          <span className={styles.cardRating}>
            ★ Puan: {rating?.average || 'N/A'}
          </span>
        </div>
        
        <div className={styles.cardInfo}>
          {/* Sadece ilk 2 türü göster, sığmazsa ... koy */}
          <span>Tür: {genres?.slice(0, 2).join(', ') || 'N/A'}</span>
        </div>
        
        <p className={styles.cardSummary}>
          {summary ? stripHtml(summary) : 'Özet bulunamadı.'}
        </p>
        
        <div className={styles.buttonGroup}>
          <Link to={`/show/${id}`} className="btn btn-primary" style={{textAlign: 'center'}}>
            Detaylar
          </Link>
          <button onClick={handleAddWatchlist} className="btn btn-success">
            Listeye Ekle
          </button>
        </div>
      </div>
    </article>
  );
}

export default TVCard;