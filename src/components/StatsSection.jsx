import './StatsSection.css';

const StatsSection = () => {
  return (
    <section className="stats-section">
      <div className="stats-container">
        <h2 className="stats-title">
          {'Adapty обрабатывает доход от подписок с самым высоким SLA уровнем в индустрии'}
        </h2>
        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-value">{'$2 млрд.'}</div>
            <div className="stat-label">{'обрабатываемого дохода'}</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">99.99%</div>
            <div className="stat-label">{'времени безотказной работы'}</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{'2.5 млрд.'}</div>
            <div className="stat-label">{'обслуживаемых пользователей'}</div>
          </div>
          <div className="stat-box">
            <div className="stat-value">{'60 млрд.'}</div>
            <div className="stat-label">{'обращений к API / месяц'}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
