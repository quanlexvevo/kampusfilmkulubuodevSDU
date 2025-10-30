// src/components/ErrorMessage.js
import React from 'react';
// Bu bileşen artık kendi CSS modülüne ihtiyaç duymuyor, 
// index.css'teki global stilleri kullanıyor.

function ErrorMessage({ onRetry }) {
  return (
    // Global .error-message sınıfını kullan
    <div className="error-message">
      <p>Veri yüklenirken bir hata oluştu.</p>
      {/* Global .btn ve .btn-primary sınıflarını kullan */}
      <button onClick={onRetry} className="btn btn-primary">
        Tekrar Dene
      </button>
    </div>
  );
}

export default ErrorMessage;