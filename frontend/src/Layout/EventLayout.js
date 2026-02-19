import React from 'react'
import { Outlet } from 'react-router'
import EventsNavigation from '../components/EventsNavigation'

function EventLayout() {
    return (
        <>
            <EventsNavigation />
            <Outlet />
        </>
    )
}

export default EventLayout