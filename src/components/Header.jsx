import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo">
            <span className="logo-text">adapty</span>
            <span className="logo-badge">RU</span>
          </div>
        </div>

        <nav className="header-nav">
          <div className="nav-item">
            <span>{'Продукт'}</span>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor">
              <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div className="nav-item">
            <span>{'Кейсы'}</span>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor">
              <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div className="nav-item">
            <span>{'Ресурсы'}</span>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor">
              <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div className="nav-item">
            <span>{'Документация'}</span>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="currentColor">
              <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div className="nav-item">
            <span>{'Цены'}</span>
          </div>
          <div className="nav-item nav-item-orange">
            <span>web2app</span>
          </div>
        </nav>

        <div className="header-right">
          <button className="btn-login">{'Войти'}</button>
          <button className="btn-start">{'Начать'}</button>
          <button className="btn-demo">{'Запись на демо'}</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
