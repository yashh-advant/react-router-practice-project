import React from 'react'
import { useParams } from 'react-router'

function EventDetailPage() {
  const { eventId } = useParams();
  return (
    <>
      <div>
        {eventId}
      </div>
    </>
  )
}

export default EventDetailPage