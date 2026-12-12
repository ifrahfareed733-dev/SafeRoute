import { useState } from 'react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav>
      <div className="logo">
          SafeRoute
      </div>

      <button
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
      >
        {isOpen ? '✕' : '☰'}
      </button>

      <ul className={isOpen ? 'nav-links open' : 'nav-links'}>
        <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
        <li><a href="#route-search" onClick={() => setIsOpen(false)}>Find a Route</a></li>
        <li><a href="#safety-information" onClick={() => setIsOpen(false)}>Safety Information</a></li>
        <li><a href="#community-reporting" onClick={() => setIsOpen(false)}>Report Concern</a></li>
        <li><a href="#sop-generator" onClick={() => setIsOpen(false)}>Safety Procedures</a></li>
      </ul>
    </nav>
  )
}

export default Navbar
