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
                                <h3>Market Analysis</h3>
                                <p>It is a long established fact that a reader will be distracted by the readable content</p>
                                <a href="/" className="more">See More</a>
                            </div>
                            <div className="grid">
                                <div className="icon">
                                    <div className="shape">
                                        <i className="fi flaticon-research"></i>
                                    </div>
                                </div>
                                <h3>SEO Consultancy</h3>
                                <p>It is a long established fact that a reader will be distracted by the readable content</p>
                                <a href="/" className="more">See More</a>
                            </div>
                            <div className="grid">
                                <div className="icon">
                                    <div className="shape">
                                        <i className="fi flaticon-keyword"></i>
                                    </div>
                                </div>
                                <h3>Keyword Research</h3>
                                <p>It is a long established fact that a reader will be distracted by the readable content</p>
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