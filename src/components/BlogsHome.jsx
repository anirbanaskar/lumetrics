import React from 'react'

const BlogsHome = () => {
  return (
    <div>
        <section className="blog-section section-padding">
            <div className="container">
                <div className="row">
                    <div className="col col-xs-12">
                        <div className="section-title">
                            <span>Our blog</span>
                            <h2>Lets Check Our Latest News</h2>
                        </div>                        
                    </div>
                </div>
                <div className="row">
                    <div className="col col-xs-12">
                        <div className="blog-grids clearfix">
                            <div className="grid">
                                <div className="entry-media">
                                    <img src="assets/images/blog/img-1.jpg" alt="" />
                                </div>
                                <div className="details">
                                    <h3><a href="/">How to get more traffic in your website</a></h3>
                                    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.</p>
                                    <ul className="entry-meta">
                                        <li>
                                            <img src="assets/images/blog/author.jpg" alt="" />
                                            By <a href="/">Lily Anne</a>
                                        </li>
                                        <li>Octobor 12,2018</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="grid">
                                <div className="entry-media">
                                    <img src="assets/images/blog/img-2.jpg" alt="" />
                                </div>
                                <div className="details">
                                    <h3><a href="/">25 Rules to be successful in your business.</a></h3>
                                    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.</p>
                                    <ul className="entry-meta">
                                        <li>
                                            <img src="assets/images/blog/author.jpg" alt="" />
                                            By <a href="/">Lily Anne</a>
                                        </li>
                                        <li>Octobor 12,2018</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="grid">
                                <div className="entry-media">
                                    <img src="assets/images/blog/img-3.jpg" alt="" />
                                </div>
                                <div className="details">
                                    <h3><a href="/">SEO can be the best solution for business.</a></h3>
                                    <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration.</p>
                                    <ul className="entry-meta">
                                        <li>
                                            <img src="assets/images/blog/author.jpg" alt="" />
                                            By <a href="/">Lily Anne</a>
                                        </li>
                                        <li>Octobor 12,2018</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div> 
        </section>
    </div>
  )
}

export default BlogsHome