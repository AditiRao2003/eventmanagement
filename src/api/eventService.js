const EVENTS_KEY = 'events';

const initializeEvents = () => {
  if (!localStorage.getItem(EVENTS_KEY)) {
    const sampleEvents = [
      {
        id: '1',
        title: 'React Workshop',
        description: 'Learn React fundamentals',
        date: new Date(Date.now() + 86400000).toISOString(), 
        type: 'Workshop',
        status: 'Active',
        banner: null
      },
      {
        id: '2',
        title: 'Web Development Meetup',
        description: 'Monthly web dev meetup',
        date: new Date(Date.now() - 86400000).toISOString(), 
        type: 'Meetup',
        status: 'Active',
        banner: null
      }
    ];
    localStorage.setItem(EVENTS_KEY, JSON.stringify(sampleEvents));
  }
};

export const getEvents = async () => {
  initializeEvents();
  const events = JSON.parse(localStorage.getItem(EVENTS_KEY));
  return events;
};

export const getEventById = async (id) => {
  const events = await getEvents();
  return events.find(event => event.id === id);
};

export const createEvent = async (eventData) => {
  const events = await getEvents();
  const newEvent = {
    ...eventData,
    id: Date.now().toString()
  };
  const updatedEvents = [...events, newEvent];
  localStorage.setItem(EVENTS_KEY, JSON.stringify(updatedEvents));
  return newEvent;
};

export const updateEvent = async (id, eventData) => {
  const events = await getEvents();
  const updatedEvents = events.map(event => 
    event.id === id ? { ...event, ...eventData } : event
  );
  localStorage.setItem(EVENTS_KEY, JSON.stringify(updatedEvents));
  return updatedEvents.find(event => event.id === id);
};

export const deleteEvent = async (id) => {
  const events = await getEvents();
  const updatedEvents = events.filter(event => event.id !== id);
  localStorage.setItem(EVENTS_KEY, JSON.stringify(updatedEvents));
  return true;
};