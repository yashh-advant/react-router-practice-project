
import { createBrowserRouter, RouterProvider } from 'react-router'
import HomePage from './pages/HomePage'
import EventsPage from './pages/Events';
import EventDetailPage, { deleteEvent } from './pages/EventDetail';
import NewEventPage from './pages/NewEvent';
import EditEventPage from './pages/EditEvent';
import RootLayout from './Layout/RootLayout';
import EventLayout from './Layout/EventLayout';
import { eventDetailsLoader, eventsLoader, eventsLoaderDiffer } from './loaders/loader-function';
import Error from './pages/Error';
import { eventActionHandler } from './components/EventForm';
import NewsletterPage, { newsletterAction } from './pages/NewsLetterPage';
function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: 'events',
          element: <EventLayout />,
          errorElement: <Error />,
          children: [
            {
              path: '',
              element: <EventsPage />,
              loader: eventsLoaderDiffer
            },
            {
              path: ':eventId',
              id: 'event-loader',
              loader: eventDetailsLoader,
              children: [
                {
                  index: true,
                  element: <EventDetailPage />,
                  action: deleteEvent
                },
                {
                  path: 'edit',
                  element: <EditEventPage />,
                  action: eventActionHandler
                }
              ]
            },
            {
              path: 'new',
              element: <NewEventPage />,
              action: eventActionHandler
            },


          ]
        },
        {
          path: 'newsletter',
          element: <NewsletterPage />,
          action: newsletterAction
        },
      ]
    },

  ])

  return <RouterProvider router={router} />;
}

export default App;
