import React, { useState, useEffect } from 'react';
import { getEvents } from '../api/eventService';
import StatsCard from '../components/dashboard/StatsCard';
import { FaCalendarAlt, FaRunning, FaHistory, FaChartBar } from 'react-icons/fa';
import { format } from 'date-fns';

const DashboardPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return <div className="text-center py-12">Loading dashboard...</div>;
  }

  const now = new Date();
  const totalEvents = events.length;
  const upcomingEvents = events.filter(event => new Date(event.date) > now).length;
  const ongoingEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    return eventDate.toDateString() === now.toDateString();
  }).length;
  const pastEvents = events.filter(event => new Date(event.date) < now).length;

  const upcomingEventsList = events
    .filter(event => new Date(event.date) > now)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Events" 
          value={totalEvents} 
          icon={<FaCalendarAlt size={20} />} 
          color="blue" 
        />
        <StatsCard 
          title="Upcoming Events" 
          value={upcomingEvents} 
          icon={<FaCalendarAlt size={20} />} 
          color="green" 
        />
        <StatsCard 
          title="Ongoing Events" 
          value={ongoingEvents} 
          icon={<FaRunning size={20} />} 
          color="yellow" 
        />
        <StatsCard 
          title="Past Events" 
          value={pastEvents} 
          icon={<FaHistory size={20} />} 
          color="red" 
        />
      </div>
      
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Events</h2>
        {upcomingEventsList.length > 0 ? (
          <div className="space-y-4">
            {upcomingEventsList.map(event => (
              <div key={event.id} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{event.title}</h3>
                    <p className="text-sm text-gray-500">
                      {format(new Date(event.date), 'MMMM d, yyyy h:mm a')}
                    </p>
                  </div>
                  <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
                    {event.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No upcoming events</p>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;