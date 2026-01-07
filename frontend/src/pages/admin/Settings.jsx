import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const Settings = () => {
    const { user } = useContext(AuthContext);
    const [siteName, setSiteName] = useState('');
    const [currency, setCurrency] = useState('');
    const [deliveryFee, setDeliveryFee] = useState(0);
    const [taxRate, setTaxRate] = useState(0);

    useEffect(() => {
        const fetchSettings = async () => {
            const { data } = await axios.get('http://localhost:5000/api/settings');
            if (data) {
                setSiteName(data.siteName || '');
                setCurrency(data.currency || '');
                setDeliveryFee(data.deliveryFee || 0);
                setTaxRate(data.taxRate || 0);
            }
        };
        fetchSettings();
    }, []);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put('http://localhost:5000/api/settings', {
                siteName, currency, deliveryFee, taxRate
            }, config);
            alert('Settings Updated');
        } catch (error) {
            alert('Update Failed');
        }
    };

    return (
        <div className="settings-container" style={{ maxWidth: '600px', margin: '4rem auto', padding: '2rem', background: '#16213e', borderRadius: '10px' }}>
            <h1>Website Settings</h1>
            <form onSubmit={submitHandler}>
                <label>Site Name</label>
                <input type="text" value={siteName} onChange={(e) => setSiteName(e.target.value)} />

                <label>Currency Symbol</label>
                <input type="text" value={currency} onChange={(e) => setCurrency(e.target.value)} />

                <label>Delivery Fee</label>
                <input type="number" value={deliveryFee} onChange={(e) => setDeliveryFee(e.target.value)} />

                <label>Tax Rate (%)</label>
                <input type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />

                <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Save Settings</button>
            </form>
        </div>
    );
};
export default Settings;
