import './CompaniesSection.css';

const CompaniesSection = () => {
  return (
    <section className="companies-section">
      <div className="companies-container">
        <p className="companies-text">
          {'Доверяют более 15,000+ приложений и крупнейших мировых издателей приложений'}
        </p>
        <div className="companies-logos">
          <div className="company-logo">FEELD</div>
          <div className="company-logo">bumble</div>
          <div className="company-logo">weewoo</div>
          <div className="company-logo">AppNation</div>
          <div className="company-logo">almus</div>
          <div className="company-logo">impala studios</div>
          <div className="company-logo">HUBX</div>
        </div>
      </div>
    </section>
  );
};

export default CompaniesSection;
