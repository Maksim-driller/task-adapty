import './TestingSection.css';

const TestingSection = () => {
  return (
    <>
      <section className="testing-section">
        <div className="testing-container">
          <div className="testing-left">
            <h2 className="testing-title">
              {'Тестируйте пейволлы без релизов приложения'}
            </h2>
            <p className="testing-description">
              {'Управляйте пейволлами, таргетируйте их, локализуйте и персонализируйте не выходя из браузера.'}
            </p>
            <a href="#" className="testing-link">{'Больше про A/B-тесты →'}</a>

            <div className="testimonial">
              <div className="testimonial-logo">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                </svg>
                <span>smartist</span>
              </div>
              <p className="testimonial-text">
                {'«Будь то A/B-тестирование пейволлов, прогнозирование LTV или анализ показателей подписки, Adapty — это идеальный набор инструментов для роста приложения».'}
              </p>
              <div className="testimonial-author">
                <div className="author-avatar"></div>
                <div className="author-info">
                  <div className="author-name">{'Ильгар Тали'}</div>
                  <div className="author-role">{'Основатель и директор по позиционированию'}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="testing-right">
            <div className="phone-comparison">
              <div className="comparison-phones">
                <div className="phone-mock">
                  <div className="phone-screen-variant"></div>
                  <p className="phone-label">Variant A</p>
                </div>
                <div className="phone-mock">
                  <div className="phone-screen-variant"></div>
                  <p className="phone-label">Variant B</p>
                </div>
              </div>
              <div className="predicted-winner">
                <div className="winner-icon">✨</div>
                <div className="winner-title">Predicted winner</div>
                <div className="winner-stats">
                  <div className="winner-stat">
                    <span>Variant A</span>
                    <span className="stat-value">74.5%</span>
                  </div>
                  <div className="winner-stat">
                    <span>Variant B</span>
                    <span className="stat-value">25.5%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="refund-section">
        <div className="refund-container">
          <div className="refund-left">
            <div className="refund-chart">
              <div className="chart-placeholder-refund"></div>
            </div>
          </div>
          <div className="refund-right">
            <h2 className="refund-title">
              {'Сократите ставку возврата на 40%'}
            </h2>
            <p className="refund-description">
              {'Переставьте терять доход из-за возвратов - Adapty автоматически делится данными о действиях пользователей с Apple для запросов на возврат и уменьшает их.'}
            </p>
            <a href="#" className="refund-link">{'Настройка Refund Saver →'}</a>

            <div className="testimonial">
              <div className="testimonial-logo">
                <span>🌿 Fotorama</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TestingSection;
