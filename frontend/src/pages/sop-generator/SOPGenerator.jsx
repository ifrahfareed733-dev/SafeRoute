function SOPGenerator() {
    return (
        <section id="sop-generator">
            <h2>Safety Procedures</h2>
            <p>
                Access safety guidance and recommended actions to help you respond to different safety concerns.
            </p>
            <p className="sop-note">
                Example safety procedures for demonstration purposes.
            </p>
            <div className="sop-cards">
            <div className="sop-card">
            <h3>Harassment</h3>
            <p>
                Move to a public and well-lit area. Contact someone you trust or local emergency services if you feel unsafe.
            </p>
            </div>

                <div className="sop-card">
                    <h3>Theft</h3>
                    <p>
                        Move to a safe place. Report the incident to the police
                        and avoid confronting the suspected person.
                    </p>
                </div>

                <div className="sop-card">
                    <h3>Unsafe Roads</h3>
                    <p>
                        Use a safer alternative route where possible.
                        Be cautious and report dangerous road conditions.
                    </p>
                </div>

                <div className="sop-card">
                    <h3>Poor Lighting</h3>
                    <p>
                        Consider travelling during daylight or choosing a
                        well-lit route with other people around.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default SOPGenerator