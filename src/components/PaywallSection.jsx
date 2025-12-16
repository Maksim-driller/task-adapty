import './PaywallSection.css';

const PaywallSection = () => {
  return (
    <section className="paywall-section">
      <div className="paywall-container">
        <div className="paywall-content">
          <div className="paywall-left">
            <div className="builder-phone-wrapper">
              <div className="builder-interface">
                <div className="builder-tabs">
                  <button className="builder-tab active">Builder</button>
                  <button className="builder-tab">Localization</button>
                  <button className="builder-tab">English (default)</button>
                  <button className="builder-tab add-locale">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                      <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="2"/>
                    </svg>
                    Add locale
                  </button>
                </div>
                <div className="builder-content">
                  <div className="builder-sidebar">
                    <div className="sidebar-tab active">Layout</div>
                    <div className="sidebar-tab">Products</div>
                    <div className="sidebar-tab">Text</div>
                    <div className="sidebar-tab">Buttons</div>
                  </div>
                  <div className="builder-main">
                    <div className="builder-section">
                      <div className="section-label">Products</div>
                      <div className="form-group">
                        <label>Badge text</label>
                        <input type="text" value="Most popular" readOnly />
                      </div>
                      <div className="form-group">
                        <label>Main product</label>
                        <select>
                          <option>#2</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>First product</label>
                        <input type="text" value="1-month-subscription" readOnly />
                      </div>
                      <div className="form-group">
                        <label>Title</label>
                        <input type="text" value="1 Month" readOnly />
                      </div>
                      <div className="form-group">
                        <label>Second product</label>
                        <input type="text" value="1-year-subscription-trial" readOnly />
                      </div>
                      <div className="form-group">
                        <label>Title</label>
                        <input type="text" value="1 Year" readOnly />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="phone-preview-container">
                <div className="phone-mockup">
                  <div className="phone-screen">
                    <div className="paywall-preview">
                      <div className="preview-image">
                        <div className="close-button">×</div>
                      </div>
                      <div className="preview-title">{'Unlock all Features'}</div>
                      <div className="preview-subtitle">{'Get daily updates, crafted for you. Cancel anytime.'}</div>
                      <div className="subscription-plans">
                        <div className="plan-card">
                          <div className="plan-duration">{'1 Month'}</div>
                          <div className="plan-price">{'$3.99'}</div>
                        </div>
                        <div className="plan-card popular">
                          <div className="plan-badge">{'Most popular'}</div>
                          <div className="plan-duration">{'1 Year'}</div>
                          <div className="plan-price">{'$19.99'}</div>
                        </div>
                      </div>
                      <button className="subscribe-button">{'Subscribe'}</button>
                      <div className="preview-footer">
                        <div className="footer-link">Terms</div>
                        <div className="footer-link">Privacy</div>
                        <div className="footer-link">Restore</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="paywall-right">
            <h2 className="paywall-title">
              {'Конструктор пейволлов'}
            </h2>
            <p className="paywall-description">
              {'Создавайте красивые нативные пейволлы для iOS, Android, Flutter и React Native без единой строчки кода.'}
            </p>
            <a href="#" className="paywall-link">{'Больше о создании пейволлов →'}</a>

            <div className="testimonial">
              <div className="testimonial-logo">
                <div className="testimonial-avatar"></div>
                <div>
                  <div className="testimonial-name">Moodworks Inc</div>
                  <div className="testimonial-subtitle">{'Здоровье'}</div>
                </div>
              </div>
              <p className="testimonial-text">
                {'«Конструктор пейволлов и инструменты А/Б-тестирования Adapty в сочетании друг с другом — это революция для всех, кто пытается проводить много тестов и находить быстрые выигрышные решения.»'}
              </p>
              <div className="testimonial-author">
                <div className="author-avatar"></div>
                <div className="author-info">
                  <div className="author-name">{'Майк МакСунин'}</div>
                  <div className="author-role">{'Директор по продукту'}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaywallSection;
