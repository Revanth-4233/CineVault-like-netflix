import { useState } from 'react';

const LoginPage = ({ onLogin }) => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // For demo purposes, just call onLogin
        if (email && password) {
            onLogin({ email, name: name || email.split('@')[0] });
        }
    };

    return (
        <div className="login-page">
            <div className="login-background">
                <div className="cosmic-overlay"></div>
                <div className="stars"></div>
                <div className="nebula"></div>
            </div>

            <nav className="login-navbar">
                <div className="navbar-logo-text login-logo-text">
                    <span className="logo-cine">Cine</span>
                    <span className="logo-vault">Vault</span>
                </div>
            </nav>

            <div className="login-container">
                <div className="login-form-wrapper">
                    <h1>{isSignUp ? 'Sign Up' : 'Sign In'}</h1>

                    <form onSubmit={handleSubmit} className="login-form">
                        {isSignUp && (
                            <div className="form-group">
                                <input
                                    type="text"
                                    placeholder="Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="form-input"
                                />
                            </div>
                        )}

                        <div className="form-group">
                            <input
                                type="email"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="form-input"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="form-input"
                                required
                                minLength={4}
                            />
                        </div>

                        <button type="submit" className="login-btn">
                            {isSignUp ? 'Sign Up' : 'Sign In'}
                        </button>

                        <div className="login-options">
                            <label className="remember-me">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                />
                                <span>Remember me</span>
                            </label>
                            <a href="#" className="help-link">Need help?</a>
                        </div>
                    </form>

                    <div className="login-footer">
                        <p className="signup-text">
                            {isSignUp ? 'Already have an account? ' : 'New to CineVault? '}
                            <button
                                type="button"
                                className="toggle-btn"
                                onClick={() => setIsSignUp(!isSignUp)}
                            >
                                {isSignUp ? 'Sign in now' : 'Sign up now'}
                            </button>
                        </p>

                        <p className="captcha-text">
                            This page is protected by Google reCAPTCHA to ensure you're not a bot.
                        </p>
                    </div>
                </div>
            </div>

            <footer className="login-page-footer">
                <div className="footer-content">
                    <p>Questions? Contact us.</p>
                    <div className="footer-links-grid">
                        <a href="#">FAQ</a>
                        <a href="#">Help Centre</a>
                        <a href="#">Terms of Use</a>
                        <a href="#">Privacy</a>
                        <a href="#">Cookie Preferences</a>
                        <a href="#">Corporate Information</a>
                    </div>
                    <p className="copyright">© 2024 CineVault - Unlock the World of Movies</p>
                </div>
            </footer>
        </div>
    );
};

export default LoginPage;
