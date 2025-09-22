import React from 'react'

const HeroBanner = () => {
  return (
    <div>
        <section className="hero hero-static-image">
            <div className="container">
                <div className="row">
                    <div className="col col-md-6 col-sm-7">
                        <div className="slide-title">
                            <h2>Grow Your Business With <span>O</span>ULE<span>.</span></h2>
                        </div>
                        <div className="slide-subtitle">
                            <p>Lorem ipsum, or lipsum as it is sometimes known, is dummy text used in laying out print, graphic or web designs.</p>
                        </div>
                        <div className="btns">
                            <a href="/contact-us" className="theme-btn-s2">Learn More</a>
                        </div>
                    </div>
                    <div className="hero-image">
                        <img src="" alt=""/>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default HeroBanner