function SafetyInformation() {
    return (
        <section id="safety-information">
            <h2>Safety Information</h2>
            <p>
                Stay informed about safety concerns reported in different areas.
                Review available information before planning your journey.
            </p>
            <p className="safety-note">
                Example safety information for demonstration purposes only.
            </p>
            <div className="safety-cards">
                <div className="safety-card">
                    <h3>Poor Lighting</h3>
                    <p>Some areas may have limited street lighting, especially at night.</p>
                </div>

                <div className="safety-card">
                    <h3>Theft Reports</h3>
                    <p>Community members have shared reports of theft in certain areas.</p>
                </div>

                <div className="safety-card">
                    <h3>Unsafe Roads</h3>
                    <p>Some roads may have conditions that require extra caution.</p>
                </div>
            </div>
        </section>
    )
}

export default SafetyInformation
