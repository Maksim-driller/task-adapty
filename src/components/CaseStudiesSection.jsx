import './CaseStudiesSection.css';

const CaseStudiesSection = () => {
  const cases = [
    {
      icon: '✓',
      iconBg: '#E3F2FD',
      appName: 'Productivity app',
      category: 'Продуктивность',
      metric: '+50% общей выручки',
      metricColor: '#B0BEC5',
      description: 'Как ценовые тесты раскрыли потенциал'
    },
    {
      icon: '🎨',
      iconBg: '#FFF3E0',
      appName: 'Text on Pic',
      category: 'Фото и видео',
      metric: 'Рост MRR более 30%',
      metricColor: '#FF9800',
      description: 'Как увеличить доход с помощью правильных тестов'
    },
    {
      icon: '✈️',
      iconBg: '#F3E5F5',
      appName: 'Trip planning',
      category: 'Путешествия',
      metric: '+102% рост ARPU',
      metricColor: '#9C27B0',
      description: 'Новая онбординг удвоила доход с пользователя'
    },
    {
      icon: '👻',
      iconBg: '#000',
      appName: 'Going Merry',
      category: 'Издатель приложения',
      metric: 'Рост MRR в 5 раз',
      metricColor: '#7C4DFF',
      description: 'Как масштабировать доход от подписок с помощью Paywall Builder'
    },
    {
      icon: '🐱',
      iconBg: '#E1F5FE',
      appName: 'Shmoody',
      category: 'Ментальное здоровье',
      metric: 'ARR вырос с $0 до $2M',
      metricColor: '#00BCD4',
      description: 'Как вырасти от бесплатного приложения до $2M ARR с Adapty'
    },
    {
      icon: '🌅',
      iconBg: '#FFF8E1',
      appName: 'Lively',
      category: 'Здоровье и фитнес',
      metric: 'На 83% меньше возвратов',
      metricColor: '#FFA726',
      description: 'Сэкономлено 82% потенциально дохода'
    },
    {
      icon: '💋',
      iconBg: '#FCE4EC',
      appName: 'Glam AI',
      category: 'Макияж и красота',
      metric: 'ROAS от Adapty – 108%',
      metricColor: '#E91E63',
      description: 'До 1.2 млн долларов в год за 3 месяца'
    },
    {
      icon: 'P',
      iconBg: '#E53935',
      appName: 'Pepoapp',
      category: 'Здоровье и фитнес',
      metric: 'Окупаемость – 400%',
      metricColor: '#FF5722',
      description: 'Как сделать Adapty бесплатным с помощью Refund Saver'
    },
    {
      icon: '⚡',
      iconBg: '#000',
      appName: 'Fotorama',
      category: 'Фото и видео',
      metric: '-40% возвратов',
      metricColor: '#4CAF50',
      description: 'Как снизить уровень возвратов с помощью Adapty'
    }
  ];

  return (
    <section className="case-studies-section">
      <div className="case-studies-container">
        <h2 className="case-studies-title">
          {'Реальные истории роста наших клиентов'}
        </h2>

        <div className="cases-grid">
          {cases.map((caseItem, index) => (
            <div key={index} className="case-card">
              <div className="case-header">
                <div className="case-icon" style={{ background: caseItem.iconBg }}>
                  {caseItem.icon}
                </div>
                <div className="case-app-info">
                  <div className="case-app-name">{caseItem.appName}</div>
                  <div className="case-category">{caseItem.category}</div>
                </div>
              </div>
              <div className="case-metric" style={{ color: caseItem.metricColor }}>
                {caseItem.metric}
              </div>
              <p className="case-description">{caseItem.description}</p>
              <button className="case-button">
                {'Подробнее →'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
