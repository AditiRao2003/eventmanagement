import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  getEvents, 
  createEvent, 
  updateEvent, 
  deleteEvent 
} from '../api/eventService';
import EventList from '../components/events/EventList';
import EventForm from '../components/events/EventForm';

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 3;
  const navigate = useNavigate();

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const data = await getEvents();
        setEvents(data);
      } catch (error) {
        console.error('Error loading events:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadEvents();
  }, []);

  const handleAddNew = () => {
    setCurrentEvent(null);
    setShowForm(true);
  };

  const handleEdit = (event) => {
    setCurrentEvent(event);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await deleteEvent(id);
        setEvents(events.filter(event => event.id !== id));
      } catch (error) {
        console.error('Error deleting event:', error);
      }
    }
  };

  const handleFormSubmit = async (eventData) => {
    try {
      if (currentEvent) {
        // Update existing event
        const updatedEvent = await updateEvent(currentEvent.id, eventData);
        setEvents(events.map(event => 
          event.id === currentEvent.id ? updatedEvent : event
        ));
      } else {
        // Create new event
        const newEvent = await createEvent(eventData);
        setEvents([...events, newEvent]);
      }
      setShowForm(false);
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };

  const handleViewDetails = (id) => {
    navigate(`/events/${id}`);
  };

  if (loading) {
    return <div className="text-center py-12">Loading events...</div>;
  }

  const indexOfLastEvent = currentPage * eventsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
  const currentEvents = events.slice(indexOfFirstEvent, indexOfLastEvent);
  const totalPages = Math.ceil(events.length / eventsPerPage);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Events</h1>
      </div>
      
      {showForm ? (
        <div className="bg-white shadow rounded-lg p-6">
          <EventForm
            initialData={currentEvent || {}}
            onSubmit={handleFormSubmit}
            onCancel={() => setShowForm(false)}
          />
        </div>
      ) : (
        <EventList
          events={currentEvents}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAddNew={handleAddNew}
          onViewDetails={handleViewDetails}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

export default EventsPage;