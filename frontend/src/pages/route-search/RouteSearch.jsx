import { useState } from 'react'
import RouteResults from './RouteResults'

function RouteSearch() {
    const [start, setStart] = useState('')
    const [destination, setDestination] = useState('')
    const [message, setMessage] = useState('')
    const [hasSearched, setHasSearched] = useState(false)

    function handleSearch(event) {
        event.preventDefault()

        if (!start.trim() || !destination.trim()) {
            setMessage('Please enter both your starting point and destination.')
            setHasSearched(false)
            return
        }

        setMessage(`Searching for a route from ${start} to ${destination}.`)
        setHasSearched(true)
    }
    
    return (
        <section id="route-search">
            <h2>Find a Route</h2>
            <p>Enter your starting point and destination to explore route safety information.</p>

            <form onSubmit={handleSearch}>
                <div className="form-group">
                    <label htmlFor="start">Starting point</label>
                    <input
                        type="text"
                        id="start"
                        placeholder="Enter starting location"
                        value={start}
                        onChange={(event) => setStart(event.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="destination">Destination</label>
                    <input
                        type="text"
                        id="destination"
                        placeholder="Enter destination"
                        value={destination}
                        onChange={(event) => setDestination(event.target.value)}
                    />
                </div>

                <button type="submit">Search Route</button>
            </form>
            {message && <p>{message}</p>}
            {hasSearched && (
                <RouteResults
                    start={start}
                    destination={destination}
                />
            )}
        </section>
    )
}

export default RouteSearch
