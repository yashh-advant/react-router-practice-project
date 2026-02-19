import React from 'react'
import { redirect, useRouteLoaderData } from 'react-router'
import EventItem from '../components/EventItem';

function EventDetailPage() {

  const eventData = useRouteLoaderData('event-loader')

  return (
    <>
      <div>
        <EventItem event={eventData.event} />
      </div>
    </>
  )
}

export default EventDetailPage


export const deleteEvent = async ({ request, params }) => {

  const response = await fetch(`http://localhost:8080/events/${params.eventId}`, {
    method: request.method
  })

  if (!response.ok) {
    throw new Error('Failed to add event')
  }

  return redirect('/events')
}