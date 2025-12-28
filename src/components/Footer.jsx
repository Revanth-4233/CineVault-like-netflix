import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
    const footerLinks = [
        'Audio Description',
        'Help Centre',
        'Gift Cards',
        'Media Centre',
        'Investor Relations',
        'Jobs',
        'Terms of Use',
        'Privacy',
        'Legal Notices',
        'Cookie Preferences',
        'Corporate Information',
        'Contact Us',
    ];

    return (
        <footer className="footer">
            <div className="footer-social">
                <a href="#" aria-label="Facebook"><FaFacebook /></a>
                <a href="#" aria-label="Instagram"><FaInstagram /></a>
                <a href="#" aria-label="Twitter"><FaTwitter /></a>
                <a href="#" aria-label="YouTube"><FaYoutube /></a>
            </div>
            <div className="footer-links">
                {footerLinks.map((link, index) => (
                    <a key={index} href="#">{link}</a>
                ))}
            </div>
            <button className="footer-service-code">Service Code</button>
            <p className="footer-copyright">© 2024 CineVault - Unlock the World of Movies</p>
        </footer>
    );
};

export default Footer;
