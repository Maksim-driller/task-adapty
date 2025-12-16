import './SDKSection.css';

const SDKSection = () => {
  return (
    <section className="sdk-section">
      <div className="sdk-container">
        <h2 className="sdk-title">{'Установите SDK для своей платформы'}</h2>
        <div className="sdk-grid">
          <div className="sdk-card">
            <div className="sdk-icon" style={{color: '#FF5733'}}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="currentColor">
                <path d="M50 14L32 4L14 14L14 32L32 42L50 32Z"/>
              </svg>
            </div>
            <div className="sdk-name">Swift SDK</div>
          </div>
          <div className="sdk-card">
            <div className="sdk-icon" style={{color: '#7F52FF'}}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="currentColor">
                <polygon points="32,8 48,24 32,40 16,24"/>
              </svg>
            </div>
            <div className="sdk-name">Kotlin SDK</div>
          </div>
          <div className="sdk-card">
            <div className="sdk-icon" style={{color: '#61DAFB'}}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="32" cy="32" r="8"/>
                <ellipse cx="32" cy="32" rx="24" ry="10"/>
                <ellipse cx="32" cy="32" rx="24" ry="10" transform="rotate(60 32 32)"/>
                <ellipse cx="32" cy="32" rx="24" ry="10" transform="rotate(120 32 32)"/>
              </svg>
            </div>
            <div className="sdk-name">React Native SDK</div>
          </div>
          <div className="sdk-card">
            <div className="sdk-icon" style={{color: '#fff'}}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="currentColor">
                <rect x="16" y="16" width="32" height="32" rx="4"/>
              </svg>
            </div>
            <div className="sdk-name">Unity SDK</div>
          </div>
          <div className="sdk-card">
            <div className="sdk-icon" style={{color: '#02BFFF'}}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="currentColor">
                <polygon points="32,12 48,24 48,40 32,52 16,40 16,24"/>
              </svg>
            </div>
            <div className="sdk-name">Flutter SDK</div>
          </div>
          <div className="sdk-card">
            <div className="sdk-icon" style={{color: '#45B3E0'}}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="currentColor">
                <path d="M24 20l8-8 8 8-8 8zm8 4l8 8-8 8-8-8z"/>
              </svg>
            </div>
            <div className="sdk-name">Capacitor SDK</div>
          </div>
          <div className="sdk-card">
            <div className="sdk-icon" style={{color: '#7F52FF'}}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="currentColor">
                <polygon points="32,8 48,24 32,40 16,24"/>
                <polygon points="48,24 48,40 32,40"/>
              </svg>
            </div>
            <div className="sdk-name">Kotlin Multiplatform</div>
          </div>
          <div className="sdk-card">
            <div className="sdk-icon" style={{color: '#5C8AFF'}}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="currentColor">
                <path d="M16 24c0-4 3-8 8-8h16c5 0 8 4 8 8v16c0 4-3 8-8 8H24c-5 0-8-4-8-8z"/>
              </svg>
            </div>
            <div className="sdk-name">FlutterFlow</div>
          </div>
          <div className="sdk-card">
            <div className="sdk-icon" style={{color: '#6C5CE7'}}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3">
                <circle cx="32" cy="32" r="20"/>
                <path d="M32 12v40M12 32h40"/>
              </svg>
            </div>
            <div className="sdk-name">Web API</div>
          </div>
          <div className="sdk-card">
            <div className="sdk-icon" style={{color: '#635BFF'}}>
              <svg width="64" height="64" viewBox="0 0 64 64" fill="currentColor">
                <text x="16" y="42" fontSize="32" fontWeight="bold">S</text>
              </svg>
            </div>
            <div className="sdk-name">Stripe</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SDKSection;
