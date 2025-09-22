// PortfolioCarousel.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// import modules from the modules entry
import { Autoplay } from "swiper/modules";

// core styles
import "swiper/css";
// module styles
//import 'swiper/css/navigation';
//import 'swiper/css/pagination';
import "swiper/css/autoplay";

const items = [
  "/assets/images/portfolio/img-1.jpg",
  "/assets/images/portfolio/img-2.jpg",
  "/assets/images/portfolio/img-3.jpg",
  "/assets/images/portfolio/img-4.jpg",
  "/assets/images/portfolio/img-5.jpg",
];

const PortfolioHome = () => {
  return (
    <Swiper
      modules={[Autoplay]}
      spaceBetween={10}
      slidesPerView={3}
      centeredSlides={true}
      loop={true}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      breakpoints={{
        0: { slidesPerView: 1 },
        600: { slidesPerView: 2 },
        1000: { slidesPerView: 3 },
      }}
    >
      {items.map((src, i) => (
        <SwiperSlide key={i}>
          <div className="grid">
            <div className="img-holder">
              <img src={src} alt={`Project ${i + 1}`} />
              <div className="overlay">
                <div className="details">
                  <h3>
                    <a href="/">Project Title Here</a>
                  </h3>
                  <p className="cat">Digital Art</p>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default PortfolioHome;
