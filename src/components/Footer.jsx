import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-cta">
          <h2 className="footer-cta-title">
            {'Начните сегодня или запланируйте демонстрацию для вашего личного онбординга'}
          </h2>
          <div className="footer-cta-buttons">
            <button className="cta-button-outline">
              {'НАЧАТЬ БЕСПЛАТНО'}
            </button>
            <button className="cta-button-filled">
              {'ЗАПИСАТЬСЯ НА ДЕМОНСТРАЦИЮ'}
            </button>
          </div>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">{'adapty'}</span>
            </div>
            <div className="footer-social">
              <a href="#" className="social-link">𝕏</a>
              <a href="#" className="social-link">in</a>
              <a href="#" className="social-link">⬡</a>
              <a href="#" className="social-link">⚲</a>
              <a href="#" className="social-link">▶</a>
            </div>
          </div>

          <div className="footer-columns">
            <div className="footer-column">
              <h3 className="column-title">{'Менеджмент пейволлов'}</h3>
              <ul className="column-links">
                <li><a href="#">{'Конструктор пейволлов'}</a></li>
                <li><a href="#">{'Конструктор онбординга'}</a></li>
                <li><a href="#">{'AI генератор'}</a></li>
                <li><a href="#">{'A/B тестирование'}</a></li>
                <li><a href="#">{'Автопилот'}</a></li>
                <li><a href="#">{'Таргетинг'}</a></li>
                <li><a href="#">{'Локализация'}</a></li>
                <li><a href="#">{'Удаленная конфигурация'}</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="column-title">{'Роли'}</h3>
              <ul className="column-links">
                <li><a href="#">{'Для разработчиков'}</a></li>
                <li><a href="#">{'Для маркетологов'}</a></li>
                <li><a href="#">{'Для владельцев'}</a></li>
              </ul>
              <h3 className="column-title column-title-spacing">{'Уровни'}</h3>
              <ul className="column-links">
                <li><a href="#">{'Инди'}</a></li>
                <li><a href="#">{'Стартапы'}</a></li>
                <li><a href="#">{'Издательство'}</a></li>
                <li><a href="#">{'Предприятие'}</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="column-title">{'Сравнение'}</h3>
              <ul className="column-links">
                <li><a href="#">{'RevenueCat'}</a></li>
                <li><a href="#">{'Purchasely'}</a></li>
                <li><a href="#">{'Qonversion'}</a></li>
                <li><a href="#">{'Superwall'}</a></li>
              </ul>
              <h3 className="column-title column-title-spacing">{'SDK'}</h3>
              <ul className="column-links">
                <li><a href="#">{'iOS'}</a></li>
                <li><a href="#">{'Android'}</a></li>
                <li><a href="#">{'React Native'}</a></li>
                <li><a href="#">{'Flutter'}</a></li>
                <li><a href="#">{'FlutterFlow'}</a></li>
                <li><a href="#">{'Kotlin Multiplatform'}</a></li>
                <li><a href="#">{'Capacitor'}</a></li>
                <li><a href="#">{'Unity'}</a></li>
                <li><a href="#">{'Stripe'}</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="column-title">{'Ресурсы'}</h3>
              <ul className="column-links">
                <li><a href="#">{'Блог'}</a></li>
                <li><a href="#">{'Гайды'}</a></li>
                <li><a href="#">{'Подкасты'}</a></li>
                <li><a href="#">{'Вебинары'}</a></li>
                <li><a href="#">{'Мероприятия'}</a></li>
                <li><a href="#">{'Глоссарий'}</a></li>
                <li><a href="#">{'Документация'}</a></li>
                <li><a href="#">{'Галерея пейволлов'}</a></li>
                <li><a href="#">{'Модель прогнозирования LTV'}</a></li>
                <li><a href="#">{'Финансовый календарь Apple'}</a></li>
                <li><a href="#">{'Проверка чеков Apple'}</a></li>
                <li><a href="#">{'Калькулятор подписки'}</a></li>
                <li><a href="#">{'Калькулятор экономии с возвратов'}</a></li>
                <li><a href="#">{'Отчеты по рынку подписок'}</a></li>
                <li><a href="#">{'Сообщество'}</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="column-title">{'Аналитика'}</h3>
              <ul className="column-links">
                <li><a href="#">{'Аналитика доходов'}</a></li>
                <li><a href="#">{'Аналитика LTV'}</a></li>
                <li><a href="#">{'Прогнозирование'}</a></li>
                <li><a href="#">{'Менеджер Apple Ads'}</a></li>
              </ul>
              <h3 className="column-title column-title-spacing">{'Компания'}</h3>
              <ul className="column-links">
                <li><a href="#">{'О нас'}</a></li>
                <li><a href="#">{'Контакты'}</a></li>
                <li><a href="#">{'Карьера'}</a></li>
                <li><a href="#">{'Условия'}</a></li>
                <li><a href="#">{'Конфиденциальность'}</a></li>
                <li><a href="#">{'Защита данных'}</a></li>
                <li><a href="#">{'Состояние системы'}</a></li>
                <li><a href="#">{'Соответствие SOC2'}</a></li>
                <li><a href="#">{'Партнёрство'}</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="column-title">{'Инфраструктура'}</h3>
              <ul className="column-links">
                <li><a href="#">{'SDK для подписок'}</a></li>
                <li><a href="#">{'Синхронизация'}</a></li>
                <li><a href="#">{'Резервные пейволлы'}</a></li>
                <li><a href="#">{'Контроль возвратов'}</a></li>
                <li><a href="#">{'Интеграции'}</a></li>
              </ul>
              <h3 className="column-title column-title-spacing">{'Кейсы клиентов'}</h3>
              <ul className="column-links">
                <li><a href="#">{'Интеграция подписок'}</a></li>
                <li><a href="#">{'Увеличение доходов'}</a></li>
                <li><a href="#">{'Производительность'}</a></li>
                <li><a href="#">{'Читать кейсы клиентов'}</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">{'© 2025 Adapty Tech Inc.'}</p>
          <div className="footer-language">
            <span className="language-flag">🇷🇺</span>
            <span className="language-text">{'Русский'}</span>
            <span className="language-arrow">▼</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
