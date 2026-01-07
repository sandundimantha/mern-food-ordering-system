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
        </div>
    );
};
export default Home;
