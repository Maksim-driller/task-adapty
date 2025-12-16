import './IntegrationsFlowSection.css';

const IntegrationsFlowSection = () => {
  return (
    <section className="integrations-flow-section">
      <div className="integrations-flow-container">
        <div className="integrations-left">
          <div className="flow-diagram">
            <div className="flow-card top">
              {'События покупок в приложении'}
            </div>
            <div className="flow-arrow">↓</div>
            <div className="adapty-logo-box">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff">
                <circle cx="12" cy="12" r="10"/>
              </svg>
              <span>adapty</span>
            </div>
            <div className="flow-arrow">↓</div>
            <div className="integrations-grid">
              <div className="integration-item">Airbridge</div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="8" cy="8" r="7"/>
                </svg>
                adjust
              </div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M2 2h12v12H2z"/>
                </svg>
                amazon s3
              </div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="8" cy="8" r="6"/>
                </svg>
                Amplitude
              </div>
              <div className="integration-item">Apple Ads</div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 2L14 8L8 14L2 8Z"/>
                </svg>
                AppsFlyer
              </div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="8" cy="8" r="6"/>
                </svg>
                AppMetrica
              </div>
              <div className="integration-item">ASAPTY</div>
              <div className="integration-item">branch</div>
              <div className="integration-item">braze</div>
              <div className="integration-item">facebook</div>
              <div className="integration-item">
                Firebase + Google Analytics
              </div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <rect x="2" y="2" width="12" height="12" rx="2"/>
                </svg>
                Google Cloud Storage
              </div>
              <div className="integration-item">mixpanel</div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="8" cy="8" r="6"/>
                </svg>
                OneSignal
              </div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M2 4h12v8H2z"/>
                </svg>
                PostHog
              </div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="8" cy="8" r="5"/>
                </svg>
                PUSHWOOSH
              </div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 2L12 8L8 14L4 8Z"/>
                </svg>
                revenue acquire
              </div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="8" cy="8" r="6"/>
                </svg>
                singular
              </div>
              <div className="integration-item">stripe</div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="8" cy="8" r="5"/>
                </svg>
                tenjin
              </div>
              <div className="integration-item">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 4L12 8L8 12L4 8Z"/>
                </svg>
                webhooks
              </div>
            </div>
          </div>
        </div>

        <div className="integrations-right">
          <h2 className="integrations-title">
            {'Синхронизируйте данные о покупках с другими сервисами'}
          </h2>
          <p className="integrations-description">
            {'Отправляйте подписочные события в сервисы аналитики и атрибуции.'}
          </p>
          <a href="#" className="integrations-link">{'Больше об интеграциях →'}</a>

          <div className="testimonial">
            <div className="testimonial-logo">
              <div className="blickster-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect width="32" height="32" rx="8" fill="url(#gradient)"/>
                  <defs>
                    <linearGradient id="gradient" x1="0" y1="0" x2="32" y2="32">
                      <stop offset="0%" stopColor="#667eea"/>
                      <stop offset="100%" stopColor="#764ba2"/>
                    </linearGradient>
                  </defs>
                </svg>
                <span className="blickster-text">Blickster</span>
              </div>
            </div>
            <p className="testimonial-text">
              {'«У них есть отличный внешний API, который позволяет легко передавать связанные события в другие инструменты аналитики, такие как Amplitude и Mixpanel.»'}
            </p>
            <div className="testimonial-author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <div className="author-name">{'Крис Бик'}</div>
                <div className="author-role">{'Основатель и генеральный директор'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrationsFlowSection;
