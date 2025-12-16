import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-left">
          <div className="hero-badge">
            <span className="badge-guide">{'Гайд'}</span>
            <a href="#" className="badge-link">
              {'Как вырасти до $100K | Скачать →'}
            </a>
          </div>

          <h1 className="hero-title">
            {'Платформа'}<br/>
            {'для роста'}<br/>
            {'мобильных'}<br/>
            {'приложений'}
          </h1>

          <p className="hero-description">
            {'Сэкономьте месяцы на внедрении подписок и удвойте доход от приложения благодаря эффективному управлению пейволлами.'}
          </p>

          <div className="hero-form">
            <input type="email" placeholder="Email адрес" className="hero-input"/>
            <button className="hero-btn-primary">{'Начать →'}</button>
            <button className="hero-btn-secondary">{'Запись на демо →'}</button>
          </div>
        </div>

        <div className="hero-right">
          <div className="dashboard-mockup">
            <div className="overview-card">
              <div className="card-header">Overview</div>
              <div className="revenue-stats">
                <div className="stat-item">
                  <div className="stat-label">Revenue</div>
                  <div className="stat-value">$351.4K</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">MRR</div>
                  <div className="stat-value">$113.7K</div>
                </div>
              </div>
              <div className="chart-placeholder"></div>
            </div>

            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="app-preview">
                  <div className="app-badge">FIRSTDOSE</div>
                  <div className="app-title">Breathe, Bend, Begin</div>
                  <button className="app-btn">Start with trial</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
