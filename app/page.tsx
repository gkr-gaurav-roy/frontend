"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Calendar, Users, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      router.push('/events');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-red-600"></div>
      </div>
    );
  }

  if (user) return null; // Redirecting

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-red-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <div className="flex justify-center mb-6">
          <Calendar className="h-16 w-16 text-red-600" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Welcome to{' '}
          <span className="bg-gradient-to-r from-red-600 to-black bg-clip-text text-transparent">
            EventHub
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">
          Create, manage, and discover amazing events. Whether you're organizing a conference,
          workshop, or social gathering, EventHub makes it easy to bring people together.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-gradient-to-r from-red-600 to-black hover:from-red-700 hover:to-gray-900 text-lg px-8 flex items-center justify-center gap-2"
            >
              Get Started <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/login">
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 border-red-600 text-red-600 hover:bg-red-50 transition-colors"
            >
              Sign In
            </Button>
          </Link>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: <Calendar className="h-6 w-6 text-white" />,
              title: 'Easy Event Creation',
              desc: 'Create beautiful events with our intuitive form. Add images, descriptions, and all the details your attendees need.',
              gradient: 'from-red-500 to-black',
            },
            {
              icon: <Users className="h-6 w-6 text-white" />,
              title: 'Role-Based Access',
              desc: 'Admins can manage events while regular users can browse and discover. Perfect for organizations of any size.',
              gradient: 'from-black to-red-600',
            },
            {
              icon: <Star className="h-6 w-6 text-white" />,
              title: 'Beautiful Design',
              desc: 'Modern, responsive design that works perfectly on all devices. Your events will look amazing everywhere.',
              gradient: 'from-red-600 to-black',
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="text-center p-6 bg-gray-900 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div
                className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4 bg-gradient-to-r ${feature.gradient}`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-300">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Sample Event Showcase */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Beautiful Event Listings</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                gradient: 'from-red-500 to-black',
                title: 'Web Development Conference',
                desc: 'Join industry experts for cutting-edge insights',
                date: 'Mar 15, 2024',
                time: '9:00 AM',
              },
              {
                gradient: 'from-black to-red-600',
                title: 'Design Thinking Workshop',
                desc: 'Learn innovative problem-solving techniques',
                date: 'Mar 25, 2024',
                time: '2:00 PM',
              },
            ].map((event, idx) => (
              <div
                key={idx}
                className="bg-gray-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`h-48 bg-gradient-to-r ${event.gradient}`}></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">{event.title}</h3>
                  <p className="text-gray-300 mb-4">{event.desc}</p>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>{event.date}</span>
                    <span>{event.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
