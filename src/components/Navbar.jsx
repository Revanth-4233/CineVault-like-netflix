import { useState, useEffect, useRef } from 'react';
import { FaSearch, FaBell, FaCaretDown, FaTimes, FaUser, FaPencilAlt, FaExchangeAlt, FaQuestionCircle, FaSignOutAlt } from 'react-icons/fa';
import { searchMovies, imageSize } from '../services/tmdb';

const Navbar = ({ onMovieClick, onSignOut }) => {
    const [scrolled, setScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [profileMenuOpen, setProfileMenuOpen] = useState(false);
    const searchInputRef = useRef(null);
    const searchContainerRef = useRef(null);
    const profileMenuRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Handle click outside to close search
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
                setSearchOpen(false);
                setSearchQuery('');
                setSearchResults([]);
            }
            if (profileMenuRef.current && !profileMenuRef.current.contains(e.target)) {
                setProfileMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Search movies when query changes
    useEffect(() => {
        const searchTimeout = setTimeout(async () => {
            if (searchQuery.trim().length >= 2) {
                setIsSearching(true);
                try {
                    const results = await searchMovies(searchQuery);
                    setSearchResults(results.results.slice(0, 8));
                } catch (error) {
                    console.error('Search error:', error);
                    setSearchResults([]);
                } finally {
                    setIsSearching(false);
                }
            } else {
                setSearchResults([]);
            }
        }, 300);

        return () => clearTimeout(searchTimeout);
    }, [searchQuery]);

    const handleSearchClick = () => {
        setSearchOpen(true);
        setTimeout(() => {
            searchInputRef.current?.focus();
        }, 100);
    };

    const handleResultClick = (movie) => {
        if (onMovieClick) {
            onMovieClick(movie);
        }
        setSearchOpen(false);
        setSearchQuery('');
        setSearchResults([]);
    };

    const clearSearch = () => {
        setSearchQuery('');
        setSearchResults([]);
        searchInputRef.current?.focus();
    };

    const handleSignOut = () => {
        localStorage.removeItem('cinevault_user');
        if (onSignOut) {
            onSignOut();
        }
        window.location.reload();
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-left">
                <div className="navbar-logo-text">
                    <span className="logo-cine">Cine</span>
                    <span className="logo-vault">Vault</span>
                </div>
                <ul className="navbar-links">
                    <li><a href="#" className="active">Home</a></li>
                    <li><a href="#">TV Shows</a></li>
                    <li><a href="#">Movies</a></li>
                    <li><a href="#">New & Popular</a></li>
                    <li><a href="#">My List</a></li>
                    <li><a href="#">Browse by Languages</a></li>
                </ul>
            </div>
            <div className="navbar-right">
                <div className="search-container" ref={searchContainerRef}>
                    {searchOpen ? (
                        <div className="search-box">
                            <FaSearch className="search-icon" />
                            <input
                                ref={searchInputRef}
                                type="text"
                                placeholder="Titles, people, genres"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="search-input"
                            />
                            {searchQuery && (
                                <FaTimes className="search-clear" onClick={clearSearch} />
                            )}

                            {/* Search Results Dropdown */}
                            {(searchResults.length > 0 || isSearching) && (
                                <div className="search-results">
                                    {isSearching ? (
                                        <div className="search-loading">
                                            <div className="spinner" style={{ width: '24px', height: '24px' }}></div>
                                        </div>
                                    ) : (
                                        searchResults.map((movie) => (
                                            <div
                                                key={movie.id}
                                                className="search-result-item"
                                                onClick={() => handleResultClick(movie)}
                                            >
                                                <img
                                                    src={movie.poster_path
                                                        ? `${imageSize.poster.small}${movie.poster_path}`
                                                        : 'https://via.placeholder.com/50x75?text=No+Image'
                                                    }
                                                    alt={movie.title}
                                                    className="search-result-poster"
                                                />
                                                <div className="search-result-info">
                                                    <span className="search-result-title">{movie.title}</span>
                                                    <span className="search-result-year">
                                                        {movie.release_date?.split('-')[0] || 'N/A'}
                                                    </span>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>
                    ) : (
                        <FaSearch className="navbar-icon" onClick={handleSearchClick} />
                    )}
                </div>
                <FaBell className="navbar-icon" />

                {/* Profile Menu */}
                <div className="navbar-profile" ref={profileMenuRef}>
                    <div className="profile-trigger" onClick={() => setProfileMenuOpen(!profileMenuOpen)}>
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                            alt="Profile"
                        />
                        <FaCaretDown className={`navbar-icon caret ${profileMenuOpen ? 'rotated' : ''}`} style={{ fontSize: '0.8rem' }} />
                    </div>

                    {/* Profile Dropdown Menu */}
                    {profileMenuOpen && (
                        <div className="profile-dropdown">
                            <div className="profile-dropdown-header">
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                                    alt="Profile"
                                    className="dropdown-profile-img"
                                />
                                <span>User</span>
                            </div>
                            <div className="profile-dropdown-divider"></div>
                            <ul className="profile-dropdown-menu">
                                <li onClick={() => setProfileMenuOpen(false)}>
                                    <FaPencilAlt />
                                    <span>Manage Profiles</span>
                                </li>
                                <li onClick={() => setProfileMenuOpen(false)}>
                                    <FaExchangeAlt />
                                    <span>Transfer Profile</span>
                                </li>
                                <li onClick={() => setProfileMenuOpen(false)}>
                                    <FaUser />
                                    <span>Account</span>
                                </li>
                                <li onClick={() => setProfileMenuOpen(false)}>
                                    <FaQuestionCircle />
                                    <span>Help Center</span>
                                </li>
                            </ul>
                            <div className="profile-dropdown-divider"></div>
                            <div className="profile-dropdown-signout" onClick={handleSignOut}>
                                <FaSignOutAlt />
                                <span>Sign out of CineVault</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

