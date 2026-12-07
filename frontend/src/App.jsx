import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import RouteSearch from './pages/route-search/RouteSearch'
import SafetyInformation from './pages/safety-information/SafetyInformation'
import CommunityReporting from './pages/community-reporting/CommunityReporting'
import SOPGenerator from './pages/sop-generator/SOPGenerator'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="hero">
            <div className="hero-content">
                <p className="hero-label">YOUR SAFETY MATTERS</p>

                <h1>
                    Travel with confidence.
                    <br />
                    Choose safer routes.
                </h1>

                <p className="hero-description">
                    SafeRoute helps you make informed travel decisions
                    by providing route safety information and allowing
                    communities to share safety concerns.
                </p>

                <div className="hero-actions">
                    <a href="#route-search" className="hero-button">
                        Find a Route
                    </a>

                    <a href="#community-reporting" className="hero-link">
                        Report a Concern
                    </a>
                </div>
            </div>
        </section>

        <RouteSearch />
        <SafetyInformation />
        <CommunityReporting />
        <SOPGenerator />
      </main>
      <Footer />
    </>
  )
}

export default App
