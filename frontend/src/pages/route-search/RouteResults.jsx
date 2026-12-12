function RouteResults({ start, destination }) {
    return (
        <div className="route-results">
            <h3>Route Results</h3>

            <div className="route-card">
                <h4>{start} to {destination}</h4>
                <p>This route connects your starting point to your destination.</p>
                <div className="safety-status">
                    <span>Safety Level:</span>
                    <strong className="safety-level moderate">Moderate</strong>
                </div>
                <div className="community-reports">
                    <h5>Community Safety Reports</h5>

                    <ul>
                        <li>Poor lighting reported in some areas.</li>
                        <li>Community members reported theft incidents.</li>
                        <li>Some roads may require extra caution.</li>
                    </ul>
                    <p className="mock-data-note">
                        These are sample reports for demonstration purposes only.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default RouteResults
