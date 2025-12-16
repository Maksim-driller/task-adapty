import './FunnelFoxSection.css';

const FunnelFoxSection = () => {
  return (
    <section className="funnelfox-section">
      <div className="funnelfox-container">
        <div className="funnelfox-left">
          <h2 className="funnelfox-title">
            {'Быстро увеличьте доход от приложения с помощью веб-воронок'}
          </h2>
          <p className="funnelfox-description">
            {'Создавайте и запускайте веб-воронки для приложений, интегрируйте платежи, оптимизируйте с помощью А/Б-тестирования и развивайтесь по всему миру — всё в одной платформе, без необходимости в программировании.'}
          </p>
          <a href="#" className="funnelfox-link">{'Познакомьтесь с FunnelFox →'}</a>
        </div>

        <div className="funnelfox-right">
          <div className="funnelfox-mockup">
            <div className="mockup-header">
              <div className="funnelfox-logo">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#FF6B35">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
                <span>FunnelFox</span>
              </div>
            </div>

            <div className="mockup-content">
              <div className="funnel-card survey-card">
                <div className="card-header">{'Single-select question'}</div>
                <div className="survey-options">
                  <div className="survey-header">
                    <div className="picker-icon">🎨</div>
                    <div className="picker-label">{'Picture picker'}</div>
                  </div>
                  <div className="option-grid">
                    <div className="option-item">
                      <div className="option-icon">♂</div>
                      <div className="option-label">{'Option 1'}</div>
                    </div>
                    <div className="option-item">
                      <div className="option-icon">♀</div>
                      <div className="option-label">{'Option 2'}</div>
                    </div>
                    <div className="option-item">
                      <div className="option-icon">⚧</div>
                      <div className="option-label">{'Option 3'}</div>
                    </div>
                  </div>
                </div>
                <button className="continue-button green">{'Continue'}</button>
              </div>

              <div className="funnel-card payment-card">
                <div className="payment-header">
                  <div className="promo-banner">
                    {'Get my Personal Plan before it\'s gone!'}
                  </div>
                </div>
                <div className="pricing-options">
                  <div className="price-option">
                    <div className="price-duration">{'1-week plan'}</div>
                    <div className="price-value">{'$7.99'}</div>
                  </div>
                  <div className="price-option">
                    <div className="price-duration">{'1-month plan'}</div>
                    <div className="price-value">{'$9.99'}</div>
                  </div>
                  <div className="price-option">
                    <div className="price-duration">{'3-month plan'}</div>
                    <div className="price-value">{'$19.99'}</div>
                  </div>
                </div>
                <button className="continue-button red">{'Continue'}</button>
              </div>

              <div className="funnel-card checkout-card">
                <div className="checkout-header">
                  <div className="payment-methods">
                    <span>{'Pay fast & secure with'}</span>
                    <div className="method-logos">
                      <div className="paypal-logo">PayPal</div>
                      <div className="card-logo">💳</div>
                    </div>
                  </div>
                </div>
                <div className="card-form">
                  <div className="card-visual">
                    <div className="card-number">{'•••• •••• •••• ••••'}</div>
                    <div className="card-details">
                      <span>{'MM/YY'}</span>
                      <span>{'CVV'}</span>
                    </div>
                  </div>
                  <button className="confirm-button">{'🔒 Confirm payment'}</button>
                  <button className="apple-pay-button">{'Apple Pay'}</button>
                </div>
                <div className="trust-badges">
                  <div className="guarantee-badge">
                    <div className="badge-seal">{'100% MONEY-BACK'}</div>
                    <div className="guarantee-text">
                      {'100% Money-Back Guarantee'}
                    </div>
                  </div>
                  <div className="security-logos">
                    <span>💳</span>
                    <span>✓</span>
                    <span>🔒</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FunnelFoxSection;
