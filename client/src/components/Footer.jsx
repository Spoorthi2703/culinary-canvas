export default function Footer() {
    return (
        <footer style={{
            backgroundColor: '#fff',
            padding: '40px 8%',
            marginTop: '50px',
            borderTop: '1px solid #eee',
            textAlign: 'center'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', marginBottom: '20px' }}>
                <div style={{ maxWidth: '300px', textAlign: 'left' }}>
                    <h3 style={{ color: '#004aad', marginBottom: '10px' }}>About Us</h3>
                    <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: '1.6' }}>
                        Culinary Canvas is a platform for food lovers to share their masterpieces, 
                        explore healthy recipes, and join a community of home chefs.
                    </p>
                </div>
                <div style={{ textAlign: 'left' }}>
                    <h3 style={{ color: '#004aad', marginBottom: '10px' }}>Quick Links</h3>
                    <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.9rem', color: '#f39c12' }}>
                        <li style={{marginBottom: '5px'}}>Privacy Policy</li>
                        <li style={{marginBottom: '5px'}}>Terms of Service</li>
                        <li>Contact Support</li>
                    </ul>
                </div>
            </div>
            <hr style={{ border: '0.5px solid #eee', margin: '20px 0' }} />
            <p style={{ color: '#999', fontSize: '0.8rem' }}>
                © 2025 Culinary Canvas. All Rights Reserved. Designed for Foodies.
            </p>
        </footer>
    );
}