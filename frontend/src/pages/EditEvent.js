import React from 'react'
import EventForm from '../components/EventForm'
import { useRouteLoaderData } from 'react-router'

function EditEventPage() {
  const eventData = useRouteLoaderData('event-loader')
  return (
    <div><EventForm method={'patch'} event={eventData.event} /></div>
  )
}

export default EditEventPage