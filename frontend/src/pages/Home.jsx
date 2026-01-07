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
        </div>
    );
};
export default Home;
