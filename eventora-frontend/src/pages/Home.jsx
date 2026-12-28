
import "../css/Home.css";

function Home() {
    return (
        <>
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg eventora-navbar">
                <div className="container">
                    <a className="navbar-brand eventora-logo" href="/">
                        Eventora<span>.</span>
                    </a>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#eventoraNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="eventoraNav">
                        <ul className="navbar-nav mx-auto">
                            <li className="nav-item">
                                <a className="nav-link active" href="/">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/events">Explore Events</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#categories">Categories</a>
                            </li>
                        </ul>

                        <div className="nav-buttons">
                            <a href="/login" className="login-btn">Login</a>
                            <a href="/register" className="register-btn">Sign Up</a>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <p className="hero-label">DISCOVER EXPERIENCES THAT MATTER</p>

                    <h1>
                        Find Your Next
                        <br />
                        <span>Unforgettable Event.</span>
                    </h1>

                    <p className="hero-description">
                        Discover amazing events, book your tickets,
                        and create memories that last forever.
                    </p>

                    <a href="/events" className="explore-btn">
                        Explore Events →
                    </a>
                </div>
            </section>

            {/* Categories */}
            <section className="categories-section" id="categories">
                <div className="container">
                    <div className="section-heading">
                        <p>EXPLORE BY INTEREST</p>
                        <h2>Popular Categories</h2>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="category-card">
                                <div className="category-icon">💻</div>
                                <h3>Technology</h3>
                                <p>Tech conferences and workshops</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="category-card">
                                <div className="category-icon">🎵</div>
                                <h3>Music & Entertainment</h3>
                                <p>Concerts, festivals and live shows</p>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="category-card">
                                <div className="category-icon">🚀</div>
                                <h3>Business & Networking</h3>
                                <p>Connect, learn and grow</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Events */}
            <section className="events-section" id="events">
                <div className="container">
                    <div className="section-heading">
                        <p>DON'T MISS OUT</p>
                        <h2>Upcoming Events</h2>
                    </div>

                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="event-card">
                                <div className="event-image tech-image">💻</div>
                                <div className="event-info">
                                    <span>TECHNOLOGY</span>
                                    <h3>Java Spring Boot Developer Conference</h3>
                                    <p>📍 Pune Convention Center</p>
                                    <p>📅 15 February 2027</p>
                                    <h4>₹499</h4>
                                    <button className="book-btn">View Event</button>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="event-card">
                                <div className="event-image music-image">🎸</div>
                                <div className="event-info">
                                    <span>MUSIC</span>
                                    <h3>Pune Live Music Festival</h3>
                                    <p>📍 Grand Ballroom Pune</p>
                                    <p>📅 10 March 2027</p>
                                    <h4>₹799</h4>
                                    <button className="book-btn">View Event</button>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div className="event-card">
                                <div className="event-image business-image">🚀</div>
                                <div className="event-info">
                                    <span>BUSINESS</span>
                                    <h3>Startup Business Summit 2027</h3>
                                    <p>📍 Pune Convention Center</p>
                                    <p>📅 15 April 2027</p>
                                    <h4>₹999</h4>
                                    <button className="book-btn">View Event</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="eventora-footer">
                <div className="container">
                    <h2>Eventora.</h2>
                    <p>Discover events. Experience moments. Create memories.</p>
                    <p>© 2026 Eventora. All rights reserved.</p>
                </div>
            </footer>
        </>
    );
}

export default Home;
