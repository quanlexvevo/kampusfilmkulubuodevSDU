// src/pages/ShowDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage'; // ErrorMessage'i import et
import styles from './ShowDetail.module.css'; // CSS Modülünü import et

// HTML'i temizleyen yardımcı fonksiyon
const stripHtml = (html) => {
  if (!html) return "";
  let doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || "";
}

function ShowDetail() {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const placeholderImage = 'https://static.tvmaze.com/images/no-img/no-img-portrait-text.png';

  const fetchDetails = async () => {
    setLoading(true);
    setError(false);
    try {
      const [showResult, episodesResult] = await Promise.all([
        axios(`https://api.tvmaze.com/shows/${id}`),
        axios(`https://api.tvmaze.com/shows/${id}/episodes`)
      ]);
      
      setShow(showResult.data);
      setEpisodes(episodesResult.data);
    } catch (err) {
      setError(true);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDetails();
  }, [id]);

  if (loading) return <div className="container"><LoadingSpinner /></div>;
  
  if (error) return (
    <div className="container">
      {/* Hata durumunda ErrorMessage bileşenini ve tekrar deneme butonunu göster */}
      <ErrorMessage onRetry={fetchDetails} />
    </div>
  );

  if (!show) return null;

  return (
    <div className="container">
      <Link to="/" className={styles.backLink}>
        &larr; Ana Sayfaya Dön
      </Link>
      
      <div className={styles.detailLayout}>
        <aside className={styles.poster}>
          <img 
            src={show.image?.original || placeholderImage} 
            alt={show.name}
          />
        </aside>
        
        <section className={styles.info}>
          <h1>{show.name}</h1>
          <p><strong>Türler:</strong> {show.genres?.join(', ') || 'N/A'}</p>
          <p><strong>Dil:</strong> {show.language || 'N/A'}</p>
          <p><strong>Puan:</strong> {show.rating?.average ? `${show.rating.average} / 10` : 'N/A'}</p>
          <p><strong>Yayın Durumu:</strong> {show.status || 'N/A'}</p>
          
          <hr className={styles.divider}/>
          
          <div className={styles.summary}>
            {stripHtml(show.summary) || 'Özet bulunamadı.'}
          </div>

          <h3 className={styles.episodesTitle}>Bölümler ({episodes.length})</h3>
          <div className={styles.episodesList}>
            {episodes.length > 0 ? episodes.map(ep => (
              <div key={ep.id} className={styles.episodeItem}>
                <span className={styles.episodeName}>
                  <strong>S{ep.season}B{ep.number}:</strong> {ep.name}
                </span>
                <span className={styles.episodeRating}>
                  Puan: {ep.rating?.average || 'N/A'}
                </span>
              </div>
            )) : <p style={{padding: '15px'}}>Bölüm bilgisi bulunamadı.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ShowDetail;