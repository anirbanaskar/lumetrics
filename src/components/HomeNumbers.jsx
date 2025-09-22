// src/components/HomeNumbers.jsx
import React from "react";
import CountUp from "./CountUp";

const stats = [
  { id: 1, target: 2165, suffix: "+", label: "Completed Projects" },
  { id: 2, target: 105, suffix: "k", label: "Worldwide Users" },
  { id: 3, target: 25, suffix: "+", label: "Years Of Experience" },
  { id: 4, target: 36, suffix: "+", label: "Award Winner" },
];

const HomeNumbers = () => {
  return (
    <section className="fun-fact-section section-padding">
      <div className="container">
        <div className="row">
          <div className="col col-md-6">
            <div className="img-holder">
              {/* adjust path if needed (public folder or import) */}
              <img src="/assets/images/fun-fact-pic.png" alt="" />
            </div>
          </div>

          <div className="col col-md-6">
            <div className="fun-fact-grids clearfix">
              {stats.map((s) => (
                <div className="grid" key={s.id}>
                  <div>
                    <h3>
                      <CountUp target={s.target} duration={1800} suffix={s.suffix} />
                    </h3>
                  </div>
                  <p>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeNumbers;
