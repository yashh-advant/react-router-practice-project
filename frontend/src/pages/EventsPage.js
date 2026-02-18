import { useEffect, useState } from 'react';

import EventsList from '../components/EventsList';
import { useLoaderData } from 'react-router';

function EventsPage() {
  // const [isLoading, setIsLoading] = useState(false);
  // const [error, setError] = useState();
  const events = useLoaderData();
  // const [fetchedEvents, setFetchedEvents] = useState(data);

  // console.log(data);


  // useEffect(() => {
  //   setIsLoading(true);

  //   setIsLoading(false);

  // }, []);
  return (
    <>
      {/* <div style={{ textAlign: 'center' }}>
        {isLoading && <p>Loading...</p>}
        {error && <p>{error}</p>}
      </div> */}
      <EventsList events={events} />
    </>
  );
}

export default EventsPage;