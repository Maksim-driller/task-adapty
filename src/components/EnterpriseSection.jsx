import './EnterpriseSection.css';

const EnterpriseSection = () => {
  return (
    <section className="enterprise-section">
      <div className="enterprise-container">
        <h2 className="enterprise-main-title">
          {'Платформа уровня Enterprise'}
        </h2>

        <div className="enterprise-grid">
          <div className="enterprise-column">
            <h3 className="column-title">{'Безопасность'}</h3>
            <ul className="feature-list">
              <li>{'Сертификация SOC2'}</li>
              <li>{'Шифрование данных'}</li>
              <li>{'Круглосуточный мониторинг мошенничества'}</li>
            </ul>
          </div>

          <div className="enterprise-column">
            <h3 className="column-title">{'Надежность'}</h3>
            <div className="sla-highlight">{'99.99% SLA'}</div>
            <p className="sla-description">
              {'$500 млн. в год обработанных платежей в приложениях'}
            </p>
          </div>

          <div className="enterprise-column">
            <h3 className="column-title">{'Отзывчивость'}</h3>
            <ul className="feature-list">
              <li>{'Выделенный менеджер по работе с клиентами'}</li>
              <li>{'Прямая связь через Slack'}</li>
              <li>{'Онлайн-чат на сайте'}</li>
              <li>{'Четыре способа связаться с нами'}</li>
            </ul>
          </div>
        </div>

        <div className="trust-section">
          <h3 className="trust-title">
            {'Доверие к удобству и обслуживанию клиентов'}
          </h3>
          <div className="trust-rating">
            <div className="stars">
              {'★★★★★'}
            </div>
            <span className="reviews-count">{'На основе 500+ отзывов'}</span>
          </div>
          <div className="badges-grid">
            <div className="badge-item">
              <div className="badge-icon">{'G2'}</div>
              <div className="badge-title">{'Best Results'}</div>
              <div className="badge-season">{'WINTER'}</div>
              <div className="badge-year">{'2025'}</div>
            </div>
            <div className="badge-item">
              <div className="badge-icon">{'G2'}</div>
              <div className="badge-title">{'High Performer'}</div>
              <div className="badge-season">{'WINTER'}</div>
              <div className="badge-year">{'2025'}</div>
            </div>
            <div className="badge-item">
              <div className="badge-icon">{'G2'}</div>
              <div className="badge-title">{'Best Usability'}</div>
              <div className="badge-season">{'WINTER'}</div>
              <div className="badge-year">{'2025'}</div>
            </div>
            <div className="badge-item">
              <div className="badge-icon">{'G2'}</div>
              <div className="badge-title">{'Best Relationship'}</div>
              <div className="badge-season">{'WINTER'}</div>
              <div className="badge-year">{'2025'}</div>
            </div>
            <div className="badge-item">
              <div className="badge-icon">{'G2'}</div>
              <div className="badge-title">{'Most Implementable'}</div>
              <div className="badge-season">{'WINTER'}</div>
              <div className="badge-year">{'2025'}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnterpriseSection;
