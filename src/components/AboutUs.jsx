import React from 'react'

const AboutUs = () => {
  return (
    <div>
        <section className="about-section">
            <div className="content-area">
                <div className="left-content">
                    <img src="assets/images/about-pic.png" alt="About Lumtrics" />
                </div>
                <div className="right-content">
                    <div className="about-content">
                        <div className="section-title">
                            <span>About us</span>
                            <h2>Driving Growth Through Data, Technology, and AI</h2>
                        </div>
                        <div className="details">
                            <p>At Lumetrics, we help brands transform marketing into measurable growth engines. With 10+ years of experience, we integrate performance marketing, smart technology solutions, and AI-powered funnel optimization to deliver scalable outcomes, reduced acquisition costs, and stronger customer relationships.</p>
                            <a href="/about-us" className="theme-btn">Learn more</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default AboutUs