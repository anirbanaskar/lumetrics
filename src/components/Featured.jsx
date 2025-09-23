import React from 'react'

const Featured = () => {
  return (
    <div>
        <section className="features-section section-padding">
            <div className="container">
                <div className="row">
                    <div className="col col-xs-12">
                        <div className="features-grids clearfix">
                            <div className="grid">
                                <div className="icon">
                                    <div className="shape">
                                        <i className="fi flaticon-bar-chart"></i>
                                    </div>
                                </div>
                                <h3>Growth Marketing</h3>
                                <p>Data-driven campaigns across Google & Meta that maximize ROI, enhance visibility, and deliver consistent growth through performance marketing, SEO, and paid media.</p>
                                <a href="/" className="more">See More</a>
                            </div>
                            <div className="grid">
                                <div className="icon">
                                    <div className="shape">
                                        <i className="fi flaticon-research"></i>
                                    </div>
                                </div>
                                <h3>AI Tech Systems</h3>
                                <p>End-to-end technology solutions including CRM setup, AI-driven automation, landing pages, and custom integrations that streamline operations and scale business outcomes.</p>
                                <a href="/" className="more">See More</a>
                            </div>
                            <div className="grid">
                                <div className="icon">
                                    <div className="shape">
                                        <i className="fi flaticon-keyword"></i>
                                    </div>
                                </div>
                                <h3>Funnel Intelligence</h3>
                                <p>Advanced funnel optimization services that track customer journeys, identify drop-offs, and improve conversions using AI insights, remarketing, and lookalike audiences.</p>
                                <a href="/" className="more">See More</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div> 
        </section>
    </div>
  )
}

export default Featured