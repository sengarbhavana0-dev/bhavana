import React, { useState, useEffect } from 'react';

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Banner images
  const banners = [
    "https://iamfresh.in/resources/assets/frontend/img/banner1.jpg",
    "https://iamfresh.in/resources/assets/frontend/img/banner1.jpg",
    "https://iamfresh.in/resources/assets/frontend/img/banner1.jpg"
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <section className="w-full">
      <div className="relative w-full h-[400px] md:h-[600px] overflow-hidden">
        {/* Slides Container */}
        <div 
          className="flex transition-transform duration-700 ease-in-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {banners.map((banner, index) => (
            <img 
              key={index}
              src={banner} 
              alt={`Banner ${index + 1}`}
              className="w-full h-full object-cover shrink-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;