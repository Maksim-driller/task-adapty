import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import CompaniesSection from './components/CompaniesSection'
import ManageSection from './components/ManageSection'
import StatsSection from './components/StatsSection'
import IntegrationSection from './components/IntegrationSection'
import SDKSection from './components/SDKSection'
import TestingSection from './components/TestingSection'
import AnalyticsSection from './components/AnalyticsSection'
import PaywallSection from './components/PaywallSection'
import FunnelFoxSection from './components/FunnelFoxSection'
import IntegrationsFlowSection from './components/IntegrationsFlowSection'
import TestimonialsSlider from './components/TestimonialsSlider'
import EnterpriseSection from './components/EnterpriseSection'
import CaseStudiesSection from './components/CaseStudiesSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <CompaniesSection />
      <ManageSection />
      <StatsSection />
      <IntegrationSection />
      <SDKSection />
      <TestingSection />
      <AnalyticsSection />
      <PaywallSection />
      <FunnelFoxSection />
      <IntegrationsFlowSection />
      <TestimonialsSlider />
      <EnterpriseSection />
      <CaseStudiesSection />
      <Footer />
    </div>
  )
}

export default App
