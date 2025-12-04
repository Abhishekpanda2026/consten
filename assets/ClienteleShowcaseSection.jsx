import React from 'react';

const ClienteleShowcaseSection = () => {
  const industries = [
    'IT',
    'Healthcare',
    'E-Commerce',
    'Finance',
    'Education',
    'Manufacturing',
    'Logistics',
    'Real Estate',
    'Media & Marketing',
    'Travel & Hospitality'
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* LEFT SIDE - Geometric Shapes */}
          <div className="lg:w-1/2 w-full relative">
            <div className="relative w-full h-96 md:h-[500px] flex items-center justify-center">
              {/* Large Blue Circle */}
              <div className="absolute w-64 h-64 rounded-full bg-[#198BFF] opacity-90 top-0 left-1/4"></div>
              
              {/* Green Semi-Circle */}
              <div className="absolute w-48 h-24 rounded-t-full bg-[#07C58A] opacity-90 top-1/4 right-1/4"></div>
              
              {/* Small Blue Square */}
              <div className="absolute w-16 h-16 bg-[#198BFF] opacity-90 bottom-1/4 left-1/3"></div>
              
              {/* Green Quarter Circle */}
              <div className="absolute w-32 h-32 rounded-tl-full bg-[#07C58A] opacity-90 bottom-0 right-1/3"></div>
              
              {/* Medium Blue Circle */}
              <div className="absolute w-24 h-24 rounded-full bg-[#198BFF] opacity-90 top-1/3 left-0"></div>
              
              {/* Small Green Circle */}
              <div className="absolute w-12 h-12 rounded-full bg-[#07C58A] opacity-90 bottom-1/3 right-0"></div>
              
              {/* Additional shapes for more complexity */}
              <div className="absolute w-20 h-20 rounded-tr-full bg-[#198BFF] opacity-90 top-2/3 left-1/2"></div>
              <div className="absolute w-16 h-16 rounded-full bg-[#07C58A] opacity-90 top-1/2 right-0"></div>
            </div>
          </div>
          
          {/* RIGHT SIDE - Dark Curved Panel */}
          <div className="lg:w-1/2 w-full">
            <div className="relative bg-[#0A0F1C] rounded-r-3xl lg:rounded-r-[100px] p-8 md:p-12 lg:p-16 overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#198BFF] opacity-10"></div>
              <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-[#07C58A] opacity-10"></div>
              
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Our Clientele
                </h2>
                
                <p className="text-gray-300 text-lg mb-8">
                  With extensive experience across key industries, consten delivers tailored software solutions, cloud systems, digital platforms, and enterprise-grade technology that aligns with industry-specific needs.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {industries.map((industry, index) => (
                    <div key={index} className="flex items-center">
                      <svg className="w-4 h-4 text-[#07C58A] mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      <span className="text-white">{industry}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClienteleShowcaseSection;