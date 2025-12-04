import React from 'react';

const InsightsSection = () => {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* LEFT SIDE */}
          <div className="lg:w-2/5">
            <h2 className="uppercase font-bold text-2xl md:text-3xl text-slate-900 mb-6">INSIGHTS</h2>
            <p className="text-gray-600 max-w-md">
              With deep technical expertise, we share unique insights into the innovations, best practices, and technology trends shaping the future of software development.
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:w-3/5">
            {/* BLOGS ROW */}
            <div className="group rounded-xl transition-all duration-250 ease-in-out">
              <div className="group rounded-xl p-6 transition-all duration-250 ease-in-out bg-transparent group-hover:bg-black">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold group-hover:text-white transition-colors duration-250">Blogs and Updates</h3>
                  <button className="px-6 py-2 rounded-full border border-gray-300 bg-white text-gray-900 group-hover:bg-transparent group-hover:border-white group-hover:text-white transition-all duration-250">
                    View more
                  </button>
                </div>
              </div>
            </div>

            {/* DIVIDER */}
            <div className="border-t border-gray-200 my-1"></div>

            {/* CASE STUDIES ROW */}
            <div className="group rounded-xl transition-all duration-250 ease-in-out">
              <div className="group rounded-xl p-6 transition-all duration-250 ease-in-out bg-transparent group-hover:bg-black">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold group-hover:text-white transition-colors duration-250">Case Studies</h3>
                  <button className="px-6 py-2 rounded-full border border-gray-300 bg-white text-gray-900 group-hover:bg-transparent group-hover:border-white group-hover:text-white transition-all duration-250">
                    View more
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;