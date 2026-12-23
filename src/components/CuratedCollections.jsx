import React from 'react';
import CollectionImageDescriptions from './CollectionImageDescriptions';

export default function CuratedCollections() {
  return (
    <section
      className="py-16 md:py-20 bg-[#F7F4EF] border-y border-[#B89F8A]/35"
      id="boxes"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#7A5E4A]/12 text-[#7A5E4A] border border-[#7A5E4A]/25 mb-3 fade-up-element">
            OUR CURATED COLLECTIONS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#4B362A] mb-0 fade-up-element">
            Every Stage Deserves Care
          </h2>
        </div>

        {/* Curated Collections In-Depth Overview (4 Alternating Circular-Badge Rows) */}
        <CollectionImageDescriptions />
      </div>
    </section>
  );
}
