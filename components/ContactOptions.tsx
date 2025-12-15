'use client';

import Link from 'next/link';

const options = [
  {
    title: 'Raise a Support Ticket',
    description: 'Submit a detailed request to our support team for technical or account-related issues.',
    href: '/raise-ticket',
    cta: 'Open a Ticket',
  },
  {
    title: 'Knowledge Base',
    description: 'Browse our comprehensive library of articles, guides, and frequently asked questions.',
    href: '/knowledge-base',
    cta: 'Explore Articles',
  },
  {
    title: 'Live Chat',
    description: 'Connect with a support agent in real-time for immediate assistance.',
    href: '/live-chat',
    cta: 'Start Chatting',
  },
];

export default function ContactOptions() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600">Get Support</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How can we help you today?
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Choose one of the options below to get the support you need. Our team is ready to assist you.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            {options.map((option) => (
              <div key={option.title} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                  {option.title}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{option.description}</p>
                  <p className="mt-6">
                    <Link href={option.href} className="text-sm font-semibold leading-6 text-blue-600">
                      {option.cta} <span aria-hidden="true">→</span>
                    </Link>
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}