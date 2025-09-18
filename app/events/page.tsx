"use client";

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useEvents } from '@/contexts/EventContext';
import EventCard from '@/components/EventCard';
import EventDetailModal from '@/components/EventDetailModal';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Calendar, Plus } from 'lucide-react';
import Link from 'next/link';
import { Event } from '@/contexts/EventContext';

export default function EventsPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { events = [] } = useEvents();
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const router = useRouter();

  const handleEventClick = (event: Event) => {
    if (!event) return;
    setSelectedEvent(event);
    setIsDetailModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsDetailModalOpen(false);
    setSelectedEvent(null);
  };

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch =
        event.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDate = !dateFilter || event.date === dateFilter;
      return matchesSearch && matchesDate;
    });
  }, [events, searchTerm, dateFilter]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500" />
      </div>
    );
  }

  if (!user) {
    router.push('/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-400 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Discover Amazing Events
          </h1>
          <p className="text-xl text-cyan-100 mb-8 max-w-2xl mx-auto">
            Find events that inspire, educate, and connect you with your community
          </p>

          {user.role === 'admin' && (
            <Link href="/admin/events">
              <Button size="lg" variant="secondary" className="bg-white text-teal-600 hover:bg-gray-100">
                <Plus className="h-5 w-5 mr-2" />
                Create Event
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Search & Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search events by title or description..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-10 h-12 text-base"
              />
            </div>

            <div className="relative min-w-[12rem]">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="date"
                value={dateFilter}
                onChange={e => setDateFilter(e.target.value)}
                className="pl-10 h-12"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            {(searchTerm || dateFilter) && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setDateFilter('');
                }}
                className="h-12 px-6"
              >
                Clear Filters
              </Button>
            )}
          </div>

          {(searchTerm || dateFilter) && (
            <p className="mt-4 text-sm text-gray-600">
              Showing {filteredEvents.length} of {events.length} events
              {searchTerm && <span className="ml-1">matching "{searchTerm}"</span>}
              {dateFilter && <span className="ml-1">for {new Date(dateFilter).toLocaleDateString()}</span>}
            </p>
          )}
        </div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredEvents.map(event => (
              <EventCard key={event.id} event={event} onClick={handleEventClick} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              {searchTerm || dateFilter ? 'No events found' : 'No events available'}
            </h3>
            <p className="text-gray-500 mb-6">
              {searchTerm || dateFilter
                ? 'Try adjusting your search filters to find more events.'
                : 'Check back later for upcoming events or create one if you are an admin.'}
            </p>
            {user.role === 'admin' && !searchTerm && !dateFilter && (
              <Link href="/admin/events">
                <Button className="bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Event
                </Button>
              </Link>
            )}
          </div>
        )}
      </section>

      {/* Stats Section */}
      {events.length > 0 && (
        <section className="mt-16 bg-gradient-to-r from-cyan-50 to-teal-50 rounded-3xl p-8 max-w-7xl mx-auto">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Event Statistics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="text-3xl font-bold text-teal-500 mb-2">{events.length}</div>
                <div className="text-gray-600">Total Events</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="text-3xl font-bold text-cyan-500 mb-2">
                  {events.filter(e => new Date(e.date) >= new Date()).length}
                </div>
                <div className="text-gray-600">Upcoming Events</div>
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="text-3xl font-bold text-blue-500 mb-2">
                  {new Set(events.map(e => e.date)).size}
                </div>
                <div className="text-gray-600">Event Days</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Event Detail Modal */}
      <EventDetailModal
        event={selectedEvent}
        isOpen={isDetailModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}
