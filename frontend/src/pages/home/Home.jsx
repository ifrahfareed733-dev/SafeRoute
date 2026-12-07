function Home() {
    return (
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
    )
}

export default Home