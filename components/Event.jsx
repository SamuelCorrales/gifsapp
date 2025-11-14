export const events = ({event, startDate, endDate }) => {
    return (
        <div className="event-container">
            <h3>{event}</h3>
            <p>Start Date: {startDate}</p>
            <p>End Date: {endDate}</p>
        </div>
    );
}