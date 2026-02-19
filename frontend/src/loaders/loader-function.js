
export const eventsLoader = async () => {
    const response = await fetch('http://localhost:8080/events');

    if (!response.ok) {
        throw new Error('Could not fetch events');
    } else {
        const data = response.json();
        return data;
    }
}

export const eventsLoaderDiffer = () => {
    return ({
        events: eventsLoader()
    })
}


export const eventDetailsLoader = async ({ req, params }) => {

    const { eventId } = params;
    const response = await fetch(`http://localhost:8080/events/${eventId}`);

    if (!response.ok) {
        throw new Error('Could not fetch events');
    } else {
        return response;
    }
}