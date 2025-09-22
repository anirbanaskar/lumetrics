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
                            <h2>Great Digital Agency For Your Business Solution</h2>
                        </div>
                        <div className="details">
                            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here English.</p>
                            <a href="/" className="theme-btn">Learn more</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default AboutUs