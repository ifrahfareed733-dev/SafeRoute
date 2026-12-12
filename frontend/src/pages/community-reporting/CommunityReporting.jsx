import { useState } from 'react'

function CommunityReporting() {
    const [location, setLocation] = useState('')
    const [category, setCategory] = useState('')
    const [description, setDescription] = useState('')
    const [message, setMessage] = useState('')
    const [messageType, setMessageType] = useState('')

    function handleSubmit(event) {
        event.preventDefault()

        if (!location.trim() || !category || !description.trim()) {
            setMessageType('error')
            setMessage('Please complete all fields before submitting.')
            return
        }

        if (location.trim().length < 3) {
            setMessageType('error')
            setMessage('Location must be at least 3 characters.')
            return
        }

        if (description.trim().length < 10) {
            setMessageType('error')
            setMessage('Description must be at least 10 characters.')
            return
        }

        // TODO: connect to backend API
        setMessageType('success')
        setMessage('Your safety report has been submitted successfully.')

        setLocation('')
        setCategory('')
        setDescription('')
    }

    return (
        <section id="community-reporting">
            <h2>Report a Safety Concern</h2>
            <p>Help your community stay informed by reporting safety concerns in your area.</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="location">Location</label>
                    <input
                        type="text"
                        id="location"
                        placeholder="Enter the location of the concern"
                        value={location}
                        onChange={(event) => {
                            setLocation(event.target.value)
                            setMessage('')
                            setMessageType('')
                        }}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="category">Report Category</label>
                    <select 
                        id="category"
                        value={category}
                        onChange={(event) => {
                            setCategory(event.target.value)
                            setMessage('')
                            setMessageType('')
                        }}
                    >
                        <option value="">Select a category</option>
                        <option value="harassment">Harassment</option>
                        <option value="theft">Theft</option>
                        <option value="poor-lighting">Poor lighting</option>
                        <option value="unsafe-roads">Unsafe roads</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        placeholder="Describe the safety concern..."
                        rows="5"
                        value={description}
                        onChange={(event) => {
                            setDescription(event.target.value)
                            setMessage('')
                            setMessageType('')
                        }}
                    />
                </div>

                <button type="submit">Submit Report</button>
            </form>
            {message && (
                <p role="alert" className={`form-message ${messageType}`}>
                    {message}
                </p>
            )}
        </section>
    )
}

export default CommunityReporting
