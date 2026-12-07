import Home from './pages/home/Home'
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
        <Home />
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
