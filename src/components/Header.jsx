import React from 'react';
const Header = () => {
return (
    <div>
        <header id="header" className="site-header header-style-1">
            <nav className="navigation navbar navbar-default">
                <div className="container">
                    <div className="navbar-header">
                        {/*
                        <button type="button" className="open-btn">
                            <span className="sr-only">Toggle navigation</span>
                            <span className="icon-bar"></span>
                            <span className="icon-bar"></span>
                            <span className="icon-bar"></span>
                        </button> */}
                        <a className="navbar-brand" href="index.html"><img src="assets/images/logo.png" height="25" alt="Company Logo" /></a>
                    </div>
                    <div id="navbar" className="navbar-collapse collapse navigation-holder">
                        <button className="close-navbar"><i className="ti-close"></i></button>
                        <ul className="nav navbar-nav">
                            <li className="menu-item-has-children">
                                <a href="/">Home</a>
                            </li>
                            <li className="menu-item-has-children">
                                <a href="/about-us">About us</a>
                            </li>
                            <li className="menu-item-has-children">
                                <a href="/services">Services</a>
                                <ul className="sub-menu">
                                    <li><a href="/performance-marketing">Performance Marketing</a></li>
                                    <li><a href="/funnel-optimization">Funnel Optimization</a></li>
                                    <li><a href="/ecommerce-marketing">Ecommerce Marketing</a></li>
                                </ul>
                            </li>
                            <li className="menu-item-has-children">
                                <a href="/case-studies">Case Studies</a>
                            </li>
                            <li className="menu-item-has-children">
                                <a href="/blogs">Blogs</a>
                            </li>
                            <li><a href="/contact-us">Contact us</a></li>
                        </ul>
                    </div>
                    <div className="quote-btn">
                        <a href="/contact-us" className="theme-btn">Get Started</a>
                    </div>
                </div>
            </nav>
        </header>
        
    </div>
)
}
export default Header