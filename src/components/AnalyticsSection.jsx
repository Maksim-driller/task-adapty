import './AnalyticsSection.css';

const AnalyticsSection = () => {
  return (
    <section className="analytics-section">
      <div className="analytics-container">
        <div className="analytics-left">
          <h2 className="analytics-title">
            {'Смотрите показатели подписок в любой момент'}
          </h2>
          <p className="analytics-description">
            {'Следите за экономикой приложения в реальном времени, используя готовую систему аналитики с более чем 20 показателями.'}
          </p>
          <a href="#" className="analytics-link">{'Больше об аналитике →'}</a>

          <div className="testimonial">
            <div className="testimonial-logo">
              <div className="moonly-icon">🌙</div>
              <span>Moonly</span>
            </div>
            <div className="testimonial-subtitle">{'Лунный календарь'}</div>
            <p className="testimonial-text">
              {'«Аналитика Adapty предоставляет неоценимые сведения об успешности нашего приложения. Благодаря подробным показателям дохода, оттока и ARPU, мы принимаем обоснованные решения для оптимизации нашей финансовой стратегии.»'}
            </p>
            <div className="testimonial-author">
              <div className="author-avatar"></div>
              <div className="author-info">
                <div className="author-name">{'Николай Чеботарев'}</div>
                <div className="author-role">{'Руководитель UA в Moonly.app'}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="analytics-right">
          <div className="analytics-dashboard">
            <div className="dashboard-grid">
              <div className="dashboard-card cohorts-card">
                <div className="card-mini-header">Cohorts</div>
                <div className="cohorts-table"></div>
              </div>

              <div className="dashboard-card revenue-card">
                <div className="card-mini-header">Revenue</div>
                <div className="revenue-value">$56,823</div>
                <div className="revenue-chart"></div>
              </div>

              <div className="dashboard-card funnels-card">
                <div className="card-mini-header">Funnels</div>
                <div className="funnels-bars"></div>
              </div>

              <div className="dashboard-card conversion-card">
                <div className="card-mini-header">Conversion rate from install</div>
                <div className="conversion-value">$56.8K</div>
                <div className="conversion-chart"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsSection;
