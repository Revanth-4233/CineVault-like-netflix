import { FaPlay } from 'react-icons/fa';
import { imageSize } from '../services/tmdb';

const Top10Card = ({ movie, rank, onClick, onPlay }) => {
    const posterUrl = movie.poster_path
        ? `${imageSize.poster.medium}${movie.poster_path}`
        : 'https://via.placeholder.com/130x190?text=No+Image';

    const handlePlayClick = (e) => {
        e.stopPropagation();
        if (onPlay) {
            onPlay(movie);
        }
    };

    return (
        <div className="top10-card" onClick={onClick}>
            <span className="top10-rank">{rank}</span>
            <div className="top10-poster-container">
                <img
                    src={posterUrl}
                    alt={movie.title || movie.name}
                    className="top10-poster"
                    loading="lazy"
                />
                <div className="top10-play-overlay" onClick={handlePlayClick}>
                    <FaPlay />
                </div>
            </div>
        </div>
    );
};

export default Top10Card;

