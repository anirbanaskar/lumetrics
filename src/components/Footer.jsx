import React from 'react'

const Footer = () => {
  return (
    <footer className="site-footer">
            <div className="upper-footer">
                <div className="container">
                    <div className="row">
                        <div className="col col-lg-3 col-md-3 col-sm-6">
                            <div className="widget about-widget">
                                <div className="logo widget-title">
                                    <img src="assets/images/logo.png" alt="" />
                                </div>
                                <p>Lumetrics is a growth focused marketing and technology company that specializes in optimizing the entire sales and marketing funnel.</p>
                            </div>
                        </div>
                        <div className="col col-lg-3 col-md-3 col-sm-6">
                            <div className="widget link-widget">
                                <div className="widget-title">
                                    <h3>Our Servieses</h3>
                                </div>
                                <ul>
                                    <li><a href="/paid-marketing">Paid Marketing</a></li>
                                    <li><a href="/web-app-development">Development Services</a></li>
                                    <li><a href="/ai-automation">AI Automations</a></li>
                                    <li><a href="/funnel-management">Funnel Optimization</a></li>
                                    <li><a href="/dashboard-reporting">Reports and Analytics</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col col-lg-3 col-md-3 col-sm-6">
                            <div className="widget link-widget contact-widget">
                                <div className="widget-title">
                                    <h3>Contact</h3>
                                </div>
                                <ul>
                                    <li>Address : New Delhi, India</li>
                                    <li><a href="tel:+917428118653">Phone : +91 (742) 811 8653</a></li>
                                    <li><a href="mailto:anirban@lumetrics.co">Email : anirban@lumetrics.co</a></li>
                                    <li><a href="https://wa.me/917428118653?text=Hi%2C%20I'm%20interested%20in%20your%20services">WhatsApp : +91 (742) 811 8653</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col col-lg-3 col-md-3 col-sm-6">
                            <div className="widget newsletter-widget">
                                <div className="widget-title">
                                    <h3>Newsletter</h3>
                                </div>
                                <p>Stay ahead with expert marketing updates delivered to your inbox.</p>
                                <form>
                                    <div className="input-1">
                                        <input type="email" className="form-control" placeholder="Email Address *" required />
                                    </div>
                                    <div className="submit clearfix">
                                        <button type="submit"><i className="ti-email"></i></button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div> 
            </div>
            <div className="lower-footer">
                <div className="container">
                    <div className="row">
                        <div className="separator"></div>
                        <div className="col col-xs-12">
                            <p className="copyright">Copyright &copy; 2025 LUMETRICS. All rights reserved.</p>
                            <div className="social-icons">
                                <ul>
                                    <li><a href="/"><i className="ti-facebook"></i></a></li>
                                    <li><a href="/"><i className="ti-twitter-alt"></i></a></li>
                                    <li><a href="/"><i className="ti-linkedin"></i></a></li>
                                    <li><a href="/"><i className="ti-pinterest"></i></a></li>
                                    <li><a href="/"><i className="ti-vimeo-alt"></i></a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
  )
}

export default Footer