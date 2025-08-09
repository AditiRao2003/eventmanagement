import React from 'react';
import Button from '../common/Button';
import { format } from 'date-fns';

const EventCard = ({ event, onEdit, onDelete }) => {
  const isPastEvent = new Date(event.date) < new Date();
  const isUpcoming = !isPastEvent && new Date(event.date) > new Date();

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {event.banner && (
        <div className="h-48 bg-gray-200 overflow-hidden">
          <img 
            src={event.banner} 
            alt={event.title} 
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
            <p className="text-sm text-gray-500 mt-1">
              {format(new Date(event.date), 'MMMM d, yyyy h:mm a')}
            </p>
            <span className={`inline-block px-4 py-1 text-xs font-semibold rounded-full mt-2 ${
              event.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {event.status}
            </span>
            <span className={`inline-block px-4 py-1 text-xs font-semibold rounded-full ml-2 ${
              isUpcoming ? 'bg-blue-100 text-blue-800' : 
              isPastEvent ? 'bg-gray-100 text-gray-800' : 'bg-yellow-100 text-yellow-800'
            }`}>
              {isUpcoming ? 'Upcoming' : isPastEvent ? 'Past' : 'Today'}
            </span>
          </div>
          <span className="inline-block px-4 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
            {event.type}
          </span>
        </div>
        
        <div 
          className="mt-4 text-gray-600 line-clamp-3" 
          dangerouslySetInnerHTML={{ __html: event.description }} 
        />
        
        <div className="mt-6 flex space-x-2">
          <Button variant="secondary" onClick={() => onEdit(event)}>
            Edit
          </Button>
          <Button variant="danger" onClick={() => onDelete(event.id)}>
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;