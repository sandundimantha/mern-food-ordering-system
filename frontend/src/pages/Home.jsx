import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="home-container">
            <section className="hero">
                <h1>Welcome to HungryHub</h1>
                <p>Order your favorite meals with just a few clicks.</p>
                <Link to="/menu">
                    <button className="btn-primary">Order Now</button>
                </Link>
            </section>

            <section className="how-it-works">
                <h2>How It Works</h2>
                <div className="steps-grid">
                    <div className="step-card">
                        <div className="step-number">1</div>
                        <h3>Choose Your Meal</h3>
                        <p>Browse our extensive menu and select your favorite dishes.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">2</div>
                        <h3>Place Order</h3>
                        <p>Customize your order and proceed to secure checkout.</p>
                    </div>
                    <div className="step-card">
                        <div className="step-number">3</div>
                        <h3>Fast Delivery</h3>
                        <p>Relax while our riders bring the food to your doorstep.</p>
                    </div>
                </div>
            </section>

            <section className="payment-methods-section">
                <h2>We Accept</h2>
                <div className="payment-icons-grid">
                    <div className="payment-icon-card">
                        <span>💳</span>
                        <p>Credit Card</p>
                    </div>
                    <div className="payment-icon-card">
                        <span>🅿️</span>
                        <p>PayPal</p>
                    </div>
                    <div className="payment-icon-card">
                        <span>💵</span>
                        <p>Cash on Delivery</p>
                    </div>
                </div>
            </section>

            <section className="locations-section">
                <h2>Visit Us & Delivery Areas</h2>
                <p className="section-subtitle">Proudly serving fresh food across Sri Lanka 🇱🇰</p>

                <div className="location-grid">
                    <div className="schedule-card">
                        <h3>📅 Opening Hours</h3>
                        <ul className="schedule-list">
                            <li>
                                <span>Mon - Fri</span>
                                <span>8:00 AM - 10:00 PM</span>
                            </li>
                            <li>
                                <span>Saturday</span>
                                <span>9:00 AM - 11:00 PM</span>
                            </li>
                            <li>
                                <span>Sunday</span>
                                <span>9:00 AM - 11:00 PM</span>
                            </li>
                        </ul>
                        <div className="delivery-info">
                            <h4>🚚 We Deliver To:</h4>
                            <p>Colombo, Dehiwala, Mount Lavinia, Rajagiriya, Battaramulla</p>
                        </div>
                    </div>

                    <div className="map-container">
                        <iframe
                            title="Sri Lanka Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31686.27649520038!2d79.843799895054!3d6.921828833895995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2s!4v1645498863682!5m2!1sen!2s"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy">
                        </iframe>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default Home;
