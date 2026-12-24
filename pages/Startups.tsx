import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Globe, Linkedin, Mail } from 'lucide-react';
import { INCUBATED_STARTUPS } from '../data/startups';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

const Startups: React.FC = () => {
  useDocumentMetadata(
    'Incubated Startups | CNEST TBI',
    'Explore the technology startups incubated at CNEST TBI, KLE Technological University, Belagavi — building solutions in semiconductors, AI/ML, and deep tech.'
  );

  return (
    <section className="pt-28 pb-20 min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="border-b border-gray-200 dark:border-gray-800 pb-8 mb-12">
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-2">
            CNEST TBI
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">
            Incubated Startups
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl leading-relaxed">
            Ventures nurtured at CNEST TBI, KLE Technological University, Dr. M. S. Sheshgiri Campus, Belagavi — building deep-tech products from research and early validation to market readiness.
          </p>
        </header>

        {/* Startup Profiles */}
        <div className="space-y-12">
          {INCUBATED_STARTUPS.map((startup) => (
            <article
              key={startup.id}
              id={startup.id}
              className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden"
            >
              {/* Startup Identity Header */}
              <div className="p-6 sm:p-8 lg:p-10 border-b border-gray-200 dark:border-gray-700">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="bg-white border border-gray-200 dark:border-gray-600 rounded-xl px-5 py-3.5 inline-flex items-center gap-4 self-start shrink-0">
                      <img
                        src={startup.logo.src}
                        alt={startup.logo.alt}
                        width={startup.logo.width}
                        height={startup.logo.height}
                        loading="lazy"
                        decoding="async"
                        className="h-9 sm:h-10 w-auto object-contain"
                      />
                      {startup.secondaryLogo && (
                        <>
                          <span className="h-7 w-px bg-gray-200" aria-hidden="true" />
                          <img
                            src={startup.secondaryLogo.src}
                            alt={startup.secondaryLogo.alt}
                            width={startup.secondaryLogo.width}
                            height={startup.secondaryLogo.height}
                            loading="lazy"
                            decoding="async"
                            className="h-8 sm:h-9 w-auto object-contain"
                          />
                        </>
                      )}
                    </div>

                    <div>
                      <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                        {startup.name}
                      </h2>
                      <p className="text-base font-medium text-blue-600 dark:text-blue-400 mt-1">
                        {startup.tagline}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Structured Identity Metadata */}
                <dl className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Registered Entity
                    </dt>
                    <dd className="mt-1 font-medium text-gray-900 dark:text-white">
                      {startup.registeredEntity}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Registration
                    </dt>
                    <dd className="mt-1 font-medium text-gray-900 dark:text-white">
                      {startup.registrationId}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {startup.dateIncubated ? 'Founded / Incubated' : 'Year Founded'}
                    </dt>
                    <dd className="mt-1 font-medium text-gray-900 dark:text-white">
                      {startup.dateIncubated
                        ? `${startup.yearFounded} · Incubated ${startup.dateIncubated}`
                        : startup.yearFounded}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Focus &amp; Status
                    </dt>
                    <dd className="mt-1 font-medium text-gray-900 dark:text-white">
                      {[startup.thrustArea, startup.incubationStatus, startup.stage]
                        .filter(Boolean)
                        .join(' · ')}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Body Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Main Narrative Column */}
                <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 space-y-8 lg:border-r border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                      About the Startup
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {startup.about}
                    </p>
                  </div>

                  <div className="border-l-4 border-blue-600 dark:border-blue-500 pl-5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                      Problem &amp; Solution
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {startup.problemAndSolution}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                      Products &amp; Services
                    </h3>
                    <ul className="space-y-3">
                      {startup.offerings.map((item) => (
                        <li
                          key={item.name}
                          className="text-gray-700 dark:text-gray-300 leading-relaxed"
                        >
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {item.name}:
                          </span>{' '}
                          {item.description}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`pt-2 border-t border-gray-100 dark:border-gray-700/80 ${
                      startup.highlights && startup.highlights.length > 0
                        ? 'grid grid-cols-1 md:grid-cols-2 gap-8'
                        : ''
                    }`}
                  >
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                        Target Customers
                      </h3>
                      <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                        {startup.targetCustomers.map((customer) => (
                          <li key={customer}>{customer}</li>
                        ))}
                      </ul>
                      {startup.sector && (
                        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                          <span className="font-semibold text-gray-900 dark:text-white">
                            Sector:
                          </span>{' '}
                          {startup.sector}
                        </p>
                      )}
                    </div>

                    {startup.highlights && startup.highlights.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                          Key Highlights
                        </h3>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm text-gray-700 dark:text-gray-300">
                          {startup.highlights.map((highlight) => (
                            <li key={highlight.name}>
                              <span className="font-semibold text-gray-900 dark:text-white">
                                {highlight.name}:
                              </span>{' '}
                              {highlight.description}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Founders & Contact Sidebar */}
                <aside className="lg:col-span-4 p-6 sm:p-8 lg:p-10 bg-gray-50/70 dark:bg-gray-900/40 flex flex-col justify-between gap-8 border-t lg:border-t-0 border-gray-200 dark:border-gray-700">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-5">
                      Founding Team
                    </h3>
                    <div className="space-y-4">
                      {startup.founders.map((founder) => (
                        <div
                          key={founder.name}
                          className="flex items-center gap-4 p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                        >
                          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 shrink-0 border border-gray-200 dark:border-gray-600">
                            <img
                              src={founder.photo}
                              alt={`${founder.name} — ${founder.designation}, ${startup.name}`}
                              width={founder.photoWidth}
                              height={founder.photoHeight}
                              loading="lazy"
                              decoding="async"
                              className={`w-full h-full object-cover ${founder.objectPosition ?? 'object-top'}`}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-gray-900 dark:text-white text-base leading-snug">
                              {founder.name}
                            </p>
                            <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mt-0.5">
                              {founder.designation}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Public Contact & Links */}
                  <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
                      Links &amp; Contact
                    </h3>
                    <ul className="space-y-3 text-sm">
                      {startup.websites.map((site) => (
                        <li key={site.url}>
                          <a
                            href={site.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2.5 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
                          >
                            <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                            <span>{site.label}</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                          </a>
                        </li>
                      ))}
                      {startup.emails.map((email) => (
                        <li key={email}>
                          <a
                            href={`mailto:${email}`}
                            className="inline-flex items-center gap-2.5 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors break-all"
                          >
                            <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                            <span>{email}</span>
                          </a>
                        </li>
                      ))}
                      <li>
                        <a
                          href={startup.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
                        >
                          <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                          <span>LinkedIn Profile</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </aside>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Incubation CTA */}
        <div className="mt-14 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 shadow-sm">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Interested in Incubation at CNEST TBI?
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
              Connect with our team for workspace, mentorship, prototyping support, and funding facilitation.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors shrink-0"
          >
            <span>Connect with CNEST</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Startups;

