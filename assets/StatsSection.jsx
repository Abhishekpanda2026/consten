import React, { useState, useEffect } from 'react';

const StatsSection = () => {
  const [counts, setCounts] = useState({
    clients: 0,
    years: 0,
    projects: 0,
    presence: 0
  });

  const targetCounts = {
    clients: 50,
    years: 5,
    projects: 120,
    presence: 100 // Representing "Global" as 100%
  };

  useEffect(() => {
    const duration = 2000; // Animation duration in ms
    const steps = 60; // Number of steps
    const stepDuration = duration / steps;
    
    const timers = Object.keys(targetCounts).map(key => {
      const target = targetCounts[key];
      const increment = target / steps;
      
      return setInterval(() => {
        setCounts(prev => {
          const newValue = prev[key] + increment;
          if (newValue >= target) {
            clearInterval(timers[Object.keys(targetCounts).indexOf(key)]);
            return { ...prev, [key]: target };
          }
          return { ...prev, [key]: newValue };
        });
      }, stepDuration);
    });
    
    return () => {
      timers.forEach(timer => clearInterval(timer));
    };
  }, []);

  // Format numbers with "+" suffix
  const formatNumber = (num, isYears = false) => {
    if (isYears) return `${Math.floor(num)}+ Years`;
    if (num >= 100) return "Global"; // For presence
    return `${Math.floor(num)}+`;
  };

  const stats = [
    { 
      id: 1, 
      value: counts.clients, 
      label: "Clients Worldwide", 
      color: "bg-[#198BFF]" 
    },
    { 
      id: 2, 
      value: counts.years, 
      label: "Of Experience", 
      color: "bg-[#07C58A]" 
    },
    { 
      id: 3, 
      value: counts.projects, 
      label: "Projects Delivered", 
      color: "bg-[#198BFF]" 
    },
    { 
      id: 4, 
      value: counts.presence, 
      label: "Presence in Multiple Countries", 
      color: "bg-[#07C58A]" 
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Achievements
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Delivering reliable technology and digital solutions globally.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div 
              key={stat.id} 
              className={`${stat.color} rounded-full w-40 h-40 md:w-56 md:h-56 mx-auto flex flex-col items-center justify-center text-white shadow-lg transition-all duration-200 hover:shadow-xl`}
            >
              <div className="text-2xl md:text-3xl font-bold mb-2">
                {formatNumber(stat.value, stat.id === 2)}
              </div>
              <div className="text-center px-4 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;