import './ManageSection.css';

const ManageSection = () => {
  return (
    <section className="manage-section">
      <div className="manage-container">
        <h2 className="manage-title">
          {'Управляйте своим подписочным бизнесом. Быстрее и дешевле.'}
        </h2>
        <div className="manage-grid">
          <div className="manage-card">
            <div className="card-content">
              <h3>{'Для разработчиков'}</h3>
              <p>{'Подписки SDK, интеграция, конфигурация'}</p>
            </div>
          </div>
          <div className="manage-card">
            <div className="card-content">
              <h3>{'Для владельцев'}</h3>
              <p>{'Аналитика доходов и LTV'}</p>
            </div>
          </div>
          <div className="manage-card">
            <div className="card-content">
              <h3>{'Для маркетологов'}</h3>
              <p>{'A/B тестирование, конструктор'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManageSection;
