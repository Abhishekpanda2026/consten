import React from 'react';

const AboutIntroSection = () => {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Column - Geometric Shapes */}
          <div className="lg:w-1/2 w-full relative">
            <div className="relative w-full h-96 md:h-[500px] flex items-center justify-center">
              {/* Large Blue Circle */}
              <div className="absolute w-64 h-64 rounded-full bg-blue-500 opacity-90 top-0 left-1/4"></div>
              
              {/* Green Semi-Circle */}
              <div className="absolute w-48 h-24 rounded-t-full bg-green-500 opacity-90 top-1/4 right-1/4"></div>
              
              {/* Small Blue Square */}
              <div className="absolute w-16 h-16 bg-blue-500 opacity-90 bottom-1/4 left-1/3"></div>
              
              {/* Green Quarter Circle */}
              <div className="absolute w-32 h-32 rounded-tl-full bg-green-500 opacity-90 bottom-0 right-1/3"></div>
              
              {/* Medium Blue Circle */}
              <div className="absolute w-24 h-24 rounded-full bg-blue-500 opacity-90 top-1/3 left-0"></div>
              
              {/* Small Green Circle */}
              <div className="absolute w-12 h-12 rounded-full bg-green-500 opacity-90 bottom-1/3 right-0"></div>
            </div>
          </div>
          
          {/* Right Column - Text Content */}
          <div className="lg:w-1/2 w-full">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              Accelerate your digital transformation with our end-to-end technology services
            </h2>
            
            <p className="text-gray-500 text-lg mb-4">
              consten is a global technology solutions partner delivering software development, cloud engineering, and digital transformation services for businesses of all sizes.
            </p>
            
            <p className="text-gray-500 text-lg mb-4">
              As a full-service tech partner, we help companies build scalable apps, modern websites, CRM/ERP systems, and cloud infrastructure—ensuring reliability, performance, and seamless user experiences.
            </p>
            
            <p className="text-gray-500 text-lg mb-6">
              Our clients trust us to deliver high-quality engineering solutions, from product development and DevOps to testing, automation, and growth-focused digital marketing.
            </p>
            
            <p className="text-lg font-bold text-gray-900 mb-8">
              If it's about technology, we make it possible.
            </p>
            
            <button className="inline-flex items-center gap-3 px-8 py-4 border-2 border-gray-900 rounded-full text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition-all duration-300 group">
              <span>Get in touch</span>
              <svg 
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntroSection;