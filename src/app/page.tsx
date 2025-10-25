'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [activeTab, setActiveTab] = useState('events');

  // Mock data
  const events = [
    {
      id: 1,
      title: 'Wichita Startup Pitch Night',
      date: '2025-11-05',
      time: '6:00 PM',
      location: 'The Labor Party',
      category: 'Networking',
      attendees: 45
    },
    {
      id: 2,
      title: 'AI & Machine Learning Workshop',
      date: '2025-11-12',
      time: '2:00 PM',
      location: 'WSU Innovation Campus',
      category: 'Workshop',
      attendees: 32
    },
    {
      id: 3,
      title: 'ICT Tech Meetup',
      date: '2025-11-18',
      time: '7:00 PM',
      location: 'Groover Labs',
      category: 'Meetup',
      attendees: 68
    }
  ];

  const companies = [
    {
      id: 1,
      name: 'NetApp',
      industry: 'Cloud & Storage',
      employees: '500+',
      logo: '🏢',
      hiring: true
    },
    {
      id: 2,
      name: 'Textron Aviation',
      industry: 'Aerospace Tech',
      employees: '5000+',
      logo: '✈️',
      hiring: true
    },
    {
      id: 3,
      name: 'Groover Labs',
      industry: 'Startup Hub',
      employees: '20+',
      logo: '🚀',
      hiring: false
    },
    {
      id: 4,
      name: 'Cargill Protein',
      industry: 'AgriTech',
      employees: '1000+',
      logo: '🌾',
      hiring: true
    }
  ];

  const jobs = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      company: 'NetApp',
      location: 'Wichita, KS',
      type: 'Full-time',
      salary: '$120k - $160k',
      posted: '2 days ago'
    },
    {
      id: 2,
      title: 'DevOps Engineer',
      company: 'Textron Aviation',
      location: 'Wichita, KS',
      type: 'Full-time',
      salary: '$100k - $140k',
      posted: '1 week ago'
    },
    {
      id: 3,
      title: 'UX/UI Designer',
      company: 'Local Startup',
      location: 'Remote',
      type: 'Contract',
      salary: '$80k - $110k',
      posted: '3 days ago'
    },
    {
      id: 4,
      title: 'Data Scientist',
      company: 'Cargill Protein',
      location: 'Wichita, KS',
      type: 'Full-time',
      salary: '$110k - $150k',
      posted: '5 days ago'
    }
  ];

  const news = [
    {
      id: 1,
      title: 'Wichita Ranks Top 10 for Emerging Tech Hubs',
      excerpt: 'New study shows Wichita\'s tech sector growing 23% year over year with major investments in innovation...',
      source: 'Wichita Business Journal',
      date: '2025-10-20',
      image: '📰'
    },
    {
      id: 2,
      title: 'Groover Labs Expands with New Innovation Space',
      excerpt: 'The popular startup incubator announces 15,000 sq ft expansion to accommodate growing demand...',
      source: 'ICT Tech News',
      date: '2025-10-18',
      image: '🏗️'
    },
    {
      id: 3,
      title: 'Local Startup Secures $5M Series A Funding',
      excerpt: 'Wichita-based SaaS company raises significant funding to expand operations and hire 30+ new employees...',
      source: 'Kansas Tech Weekly',
      date: '2025-10-15',
      image: '💰'
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🌾</div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  ICT Tech Scene
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Wichita&apos;s Tech Hub</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#" className="text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition">
                About
              </Link>
              <Link href="#" className="text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition">
                Resources
              </Link>
              <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition">
                Join Community
              </button>
            </nav>
            <button className="md:hidden text-gray-700 dark:text-gray-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to Wichita&apos;s Tech Community
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover events, connect with companies, find your next opportunity, and stay updated with the latest tech news in ICT.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg min-w-[140px]">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">250+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Tech Companies</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg min-w-[140px]">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">1.2K+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Tech Professionals</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg min-w-[140px]">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">180+</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Open Positions</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white dark:bg-gray-800 rounded-xl p-2 shadow-lg">
          {['events', 'companies', 'jobs', 'news'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 min-w-[120px] px-6 py-3 rounded-lg font-medium text-sm transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Events Tab */}
        {activeTab === 'events' && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-full">
                    {event.category}
                  </span>
                  <span className="text-gray-400 dark:text-gray-500">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {event.title}
                </h3>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at {event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span>{event.attendees} attending</span>
                  </div>
                </div>
                <button className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">
                  Register Now
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Companies Tab */}
        {activeTab === 'companies' && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {companies.map((company) => (
              <div
                key={company.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border border-gray-100 dark:border-gray-700"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="text-5xl mb-4">{company.logo}</div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {company.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    {company.industry}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mb-3">
                    {company.employees} employees
                  </p>
                  {company.hiring && (
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-xs font-semibold rounded-full mb-3">
                      🟢 Hiring
                    </span>
                  )}
                  <button className="w-full mt-2 py-2 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg font-medium hover:bg-blue-50 dark:hover:bg-gray-700 transition">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Jobs Tab */}
        {activeTab === 'jobs' && (
          <div className="grid gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shrink-0">
                        {job.company.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                          {job.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-2">{job.company}</p>
                        <div className="flex flex-wrap gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            {job.location}
                          </span>
                          <span>•</span>
                          <span>{job.type}</span>
                          <span>•</span>
                          <span className="font-semibold text-green-600 dark:text-green-400">{job.salary}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-500 dark:text-gray-500">{job.posted}</span>
                    <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* News Tab */}
        {activeTab === 'news' && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((article) => (
              <div
                key={article.id}
                className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border border-gray-100 dark:border-gray-700"
              >
                <div className="h-48 bg-linear-to-br from-blue-400 to-purple-500 flex items-center justify-center text-6xl">
                  {article.image}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-gray-500 dark:text-gray-500">
                      {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                      {article.source}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">
                    {article.excerpt}
                  </p>
                  <button className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🌾</span>
                <span className="font-bold text-lg">ICT Tech Scene</span>
              </div>
              <p className="text-gray-400 text-sm">
                Connecting Wichita&apos;s tech community through events, opportunities, and innovation.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white transition">About Us</Link></li>
                <li><Link href="#" className="hover:text-white transition">Contact</Link></li>
                <li><Link href="#" className="hover:text-white transition">Submit Event</Link></li>
                <li><Link href="#" className="hover:text-white transition">Post a Job</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="#" className="hover:text-white transition">Slack Channel</Link></li>
                <li><Link href="#" className="hover:text-white transition">LinkedIn Group</Link></li>
                <li><Link href="#" className="hover:text-white transition">Newsletter</Link></li>
                <li><Link href="#" className="hover:text-white transition">Code of Conduct</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Stay Connected</h4>
              <p className="text-sm text-gray-400 mb-4">Get weekly updates on tech events and opportunities.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition">
                  →
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 ICT Tech Scene. Built with ❤️ in Wichita, Kansas.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
