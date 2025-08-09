import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getEventById } from '../api/eventService';
import Button from '../components/common/Button';

const EventDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const data = await getEventById(id);
        if (!data) {
          setError('Event not found');
        } else {
          setEvent(data);
        }
      } catch (err) {
        setError('Failed to load event');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    loadEvent();
  }, [id]);

  const handleEdit = () => {
    navigate(`/events/edit/${id}`);
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return <div className="text-center py-12">Loading event details...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">{error}</p>
        <Button onClick={handleBack} className="mt-4">
          Go Back
        </Button>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Event not found</p>
        <Button onClick={handleBack} className="mt-4">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">{event.title}</h1>
        <div className="flex space-x-2">
          <Button onClick={handleEdit} variant="secondary">
            Edit Event
          </Button>
          <Button onClick={handleBack}>
            Back to Events
          </Button>
        </div>
      </div>
      
      {event.banner && (
        <div className="rounded-lg overflow-hidden">
          <img 
            src={event.banner} 
            alt={event.title} 
            className="w-full h-64 object-cover"
          />
        </div>
      )}
      
      <div className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <h3 className="text-sm font-medium text-gray-500">Date & Time</h3>
            <p className="mt-1 text-sm text-gray-900">
              {new Date(event.date).toLocaleString()}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500">Event Type</h3>
            <p className="mt-1 text-sm text-gray-900">{event.type}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500">Status</h3>
            <p className={`mt-1 text-sm font-medium ${
              event.status === 'Active' ? 'text-green-600' : 'text-red-600'
            }`}>
              {event.status}
            </p>
          </div>
        </div>
        
        <div>
          <h3 className="text-sm font-medium text-gray-500">Description</h3>
          <div 
            className="mt-2 text-gray-700 prose max-w-none" 
            dangerouslySetInnerHTML={{ __html: event.description }} 
          />
        </div>
      </div>
    </div>
  );
};

export default EventDetailPage;