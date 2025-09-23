import React, { useState } from 'react';

// Testimonial data array
const testimonials = [
  {
    name: 'Imran Hossain',
    role: 'Web Developer',
    text: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some.',
    img: 'assets/images/testimonials/img-1.jpg'
  },
  {
    name: 'Jhon Dow',
    role: 'Web Developer',
    text: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some.',
    img: 'assets/images/testimonials/img-2.jpg'
  },
  {
    name: 'Jeain Dow',
    role: 'Web Developer',
    text: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some.',
    img: 'assets/images/testimonials/img-3.jpg'
  },
  {
    name: 'Mick Dow',
    role: 'Web Developer',
    text: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some.',
    img: 'assets/images/testimonials/img-4.jpg'
  },
  {
    name: 'Shw Mice',
    role: 'Web Developer',
    text: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some.',
    img: 'assets/images/testimonials/img-5.jpg'
  },
  {
    name: 'Imran Hossain',
    role: 'Web Developer',
    text: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some.',
    img: 'assets/images/testimonials/img-6.jpg'
  }
];


const Testimonials = () => {
  // useState hook to keep track of the active slide index. Starts at 0.
  const [activeIndex, setActiveIndex] = useState(0);

  // Function to handle thumbnail clicks
  const handlePagerClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <section className="testimonials-section">
      <div className="content-area clearfix">
        <div className="left-content">
          <div className="testimonials-content">
            <div className="section-title">
              <span>Testimonial</span>
              <h2>Discover What’s Our Client Say About Us</h2>
            </div>
            
            {/* This container holds all the testimonial slides */}
            <div className="testimonials-grids">
              {testimonials.map((testimonial, index) => (
                // Each slide is rendered, but only the active one will be visible due to CSS
                <div
                  key={index}
                  className={`grid ${index === activeIndex ? 'active' : ''}`}
                >
                  <div className="quote">
                    <p>{testimonial.text}</p>
                    <div className="info">
                      <h5>{testimonial.name}</h5>
                      <span>{testimonial.role}</span>
                    </div>
                  </div>
                  <div className="client-pic">
                    <img src={testimonial.img} alt={testimonial.name} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="right-content">
          {/* This is the pager/thumbnail container */}
          <div id="testimonials-slider-pager">
            {testimonials.map((testimonial, index) => (
              <a
                key={index}
                href="#!" // Using href="#!" to prevent page jump
                onClick={(e) => {
                  e.preventDefault(); // Prevent default link behavior
                  handlePagerClick(index);
                }}
                className={`pager-item ${index === activeIndex ? 'active' : ''}`}
              >
                <img src={testimonial.img} alt={`Thumbnail for ${testimonial.name}`} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;