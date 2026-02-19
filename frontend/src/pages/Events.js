import { Suspense } from 'react';
import EventsList from '../components/EventsList';
import { Await, useLoaderData } from 'react-router-dom';

function EventsPage() {

  const { events } = useLoaderData();

  return (
    <>
      <Suspense fallback=<h1>Loading...</h1>>
        <Await resolve={events}>
          {events => {
            return <EventsList events={events.events} />
          }}
        </Await>
      </Suspense>
    </>
  );
}

export default EventsPage;



