import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ContentRow from './components/ContentRow';
import MovieModal from './components/MovieModal';
import VideoPlayer from './components/VideoPlayer';
import Footer from './components/Footer';
import LoginPage from './components/LoginPage';
import {
    getTrending,
    getPopularMovies,
    getTopRatedMovies,
    getMoviesByGenre,
    getPopularTVShows,
    genreIds,
} from './services/tmdb';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [playingMovie, setPlayingMovie] = useState(null);

    // Content state
    const [trending, setTrending] = useState([]);
    const [topRated, setTopRated] = useState([]);
    const [popular, setPopular] = useState([]);
    const [horrorMovies, setHorrorMovies] = useState([]);
    const [comedyMovies, setComedyMovies] = useState([]);
    const [actionMovies, setActionMovies] = useState([]);
    const [romanceMovies, setRomanceMovies] = useState([]);
    const [dramaMovies, setDramaMovies] = useState([]);
    const [documentaries, setDocumentaries] = useState([]);
    const [thrillerMovies, setThrillerMovies] = useState([]);
    const [sciFiMovies, setSciFiMovies] = useState([]);
    const [tvShows, setTVShows] = useState([]);

    // Check for saved login state
    useEffect(() => {
        const savedUser = localStorage.getItem('cinevault_user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
            setIsLoggedIn(true);
        }
    }, []);

    useEffect(() => {
        if (!isLoggedIn) {
            setLoading(false);
            return;
        }

        const fetchAllData = async () => {
            try {
                const [
                    trendingRes,
                    topRatedRes,
                    popularRes,
                    horrorRes,
                    comedyRes,
                    actionRes,
                    romanceRes,
                    dramaRes,
                    docRes,
                    thrillerRes,
                    sciFiRes,
                    tvRes,
                ] = await Promise.all([
                    getTrending('movie', 'week'),
                    getTopRatedMovies(),
                    getPopularMovies(),
                    getMoviesByGenre(genreIds.horror),
                    getMoviesByGenre(genreIds.comedy),
                    getMoviesByGenre(genreIds.action),
                    getMoviesByGenre(genreIds.romance),
                    getMoviesByGenre(genreIds.drama),
                    getMoviesByGenre(genreIds.documentary),
                    getMoviesByGenre(genreIds.thriller),
                    getMoviesByGenre(genreIds.scienceFiction),
                    getPopularTVShows(),
                ]);

                setTrending(trendingRes.results);
                setTopRated(topRatedRes.results);
                setPopular(popularRes.results);
                setHorrorMovies(horrorRes.results);
                setComedyMovies(comedyRes.results);
                setActionMovies(actionRes.results);
                setRomanceMovies(romanceRes.results);
                setDramaMovies(dramaRes.results);
                setDocumentaries(docRes.results);
                setThrillerMovies(thrillerRes.results);
                setSciFiMovies(sciFiRes.results);
                setTVShows(tvRes.results);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchAllData();
    }, [isLoggedIn]);

    const handleLogin = (userData) => {
        setUser(userData);
        setIsLoggedIn(true);
        setLoading(true);
        localStorage.setItem('cinevault_user', JSON.stringify(userData));
    };

    const handleMovieClick = (movie) => {
        setSelectedMovie(movie);
    };

    const handleCloseModal = () => {
        setSelectedMovie(null);
    };

    const handlePlay = (movie) => {
        setPlayingMovie(movie);
    };

    const handleCloseVideo = () => {
        setPlayingMovie(null);
    };

    // Show login page if not logged in
    if (!isLoggedIn) {
        return <LoginPage onLogin={handleLogin} />;
    }

    // Get a random featured movie for the hero banner
    const featuredMovie = trending[0] || popular[0];

    if (loading) {
        return (
            <div className="loading-screen">
                <div className="navbar-logo-text" style={{ marginBottom: '20px' }}>
                    <span className="logo-cine" style={{ fontSize: '3rem' }}>Cine</span>
                    <span className="logo-vault" style={{ fontSize: '3rem' }}>Vault</span>
                </div>
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="app">
            <Navbar onMovieClick={handleMovieClick} />

            <main>
                <HeroBanner
                    movie={featuredMovie}
                    onMoreInfo={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Trending Now"
                    movies={trending}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Top 10 Movies in India Today"
                    movies={topRated}
                    isTop10={true}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Popular on CineVault"
                    movies={popular}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Horror Movies"
                    movies={horrorMovies}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Comedy Movies"
                    movies={comedyMovies}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Action & Adventure"
                    movies={actionMovies}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Romantic Movies"
                    movies={romanceMovies}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Drama"
                    movies={dramaMovies}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Thrillers"
                    movies={thrillerMovies}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Sci-Fi & Fantasy"
                    movies={sciFiMovies}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="Documentaries"
                    movies={documentaries}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />

                <ContentRow
                    title="TV Shows"
                    movies={tvShows}
                    onMovieClick={handleMovieClick}
                    onPlay={handlePlay}
                />
            </main>

            <Footer />

            {selectedMovie && (
                <MovieModal
                    movie={selectedMovie}
                    onClose={handleCloseModal}
                    onPlay={handlePlay}
                />
            )}

            {playingMovie && (
                <VideoPlayer
                    movie={playingMovie}
                    onClose={handleCloseVideo}
                />
            )}
        </div>
    );
}

export default App;

