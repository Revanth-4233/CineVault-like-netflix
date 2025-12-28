import { FaPlay, FaInfoCircle } from 'react-icons/fa';
import { imageSize } from '../services/tmdb';

const HeroBanner = ({ movie, onMoreInfo, onPlay }) => {
    if (!movie) return null;

    const backdropUrl = movie.backdrop_path
        ? `${imageSize.backdrop.original}${movie.backdrop_path}`
        : null;

    return (
        <section className="hero-banner">
            {backdropUrl && (
                <img
                    src={backdropUrl}
                    alt={movie.title || movie.name}
                    className="hero-backdrop"
                />
            )}
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">{movie.title || movie.name}</h1>
                <p className="hero-description">{movie.overview}</p>
                <div className="hero-buttons">
                    <button className="btn btn-primary" onClick={() => onPlay && onPlay(movie)}>
                        <FaPlay /> Play
                    </button>
                    <button className="btn btn-secondary" onClick={() => onMoreInfo(movie)}>
                        <FaInfoCircle /> More Info
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroBanner;
