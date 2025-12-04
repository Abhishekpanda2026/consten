/*
  Vanilla JavaScript version of the AboutIntroSection component
  This version can be directly integrated into the existing HTML/CSS project
*/

function initAboutIntroSection() {
  // Create the section element
  const section = document.createElement('section');
  section.className = 'py-24 md:py-32 bg-white';
  
  section.innerHTML = `
    <div class="container mx-auto px-4">
      <div class="flex flex-col lg:flex-row items-center gap-12">
        <!-- Left Column - Geometric Shapes -->
        <div class="lg:w-1/2 w-full relative">
          <div class="relative w-full h-96 md:h-[500px] flex items-center justify-center">
            <!-- Large Blue Circle -->
            <div class="absolute w-64 h-64 rounded-full bg-blue-500 opacity-90 top-0 left-1/4"></div>
            
            <!-- Green Semi-Circle -->
            <div class="absolute w-48 h-24 rounded-t-full bg-green-500 opacity-90 top-1/4 right-1/4"></div>
            
            <!-- Small Blue Square -->
            <div class="absolute w-16 h-16 bg-blue-500 opacity-90 bottom-1/4 left-1/3"></div>
            
            <!-- Green Quarter Circle -->
            <div class="absolute w-32 h-32 rounded-tl-full bg-green-500 opacity-90 bottom-0 right-1/3"></div>
            
            <!-- Medium Blue Circle -->
            <div class="absolute w-24 h-24 rounded-full bg-blue-500 opacity-90 top-1/3 left-0"></div>
            
            <!-- Small Green Circle -->
            <div class="absolute w-12 h-12 rounded-full bg-green-500 opacity-90 bottom-1/3 right-0"></div>
          </div>
        </div>
        
        <!-- Right Column - Text Content -->
        <div class="lg:w-1/2 w-full">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
            Accelerate your digital transformation with our end-to-end technology services
          </h2>
          
          <p class="text-gray-500 text-lg mb-4">
            consten is a global technology solutions partner delivering software development, cloud engineering, and digital transformation services for businesses of all sizes.
          </p>
          
          <p class="text-gray-500 text-lg mb-4">
            As a full-service tech partner, we help companies build scalable apps, modern websites, CRM/ERP systems, and cloud infrastructure—ensuring reliability, performance, and seamless user experiences.
          </p>
          
          <p class="text-gray-500 text-lg mb-6">
            Our clients trust us to deliver high-quality engineering solutions, from product development and DevOps to testing, automation, and growth-focused digital marketing.
          </p>
          
          <p class="text-lg font-bold text-gray-900 mb-8">
            If it's about technology, we make it possible.
          </p>
          
          <button class="inline-flex items-center gap-3 px-8 py-4 border-2 border-gray-900 rounded-full text-gray-900 font-medium hover:bg-gray-900 hover:text-white transition-all duration-300 group" id="get-in-touch-btn">
            <span>Get in touch</span>
            <svg 
              class="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
  
  return section;
}

// Initialize and inject the component when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // If you want to automatically inject the component, uncomment the following lines:
  // const targetElement = document.getElementById('about-intro-target'); // Make sure this element exists in your HTML
  // if (targetElement) {
  //   targetElement.appendChild(initAboutIntroSection());
  // }
  
  // Add click event for the button
  document.addEventListener('click', function(e) {
    if (e.target.id === 'get-in-touch-btn' || e.target.closest('#get-in-touch-btn')) {
      // Replace with your actual contact page URL
      window.location.href = '/contact.html';
    }
  });
});