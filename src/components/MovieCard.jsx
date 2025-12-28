import { FaPlay, FaPlus, FaThumbsUp, FaChevronDown } from 'react-icons/fa';
import { imageSize } from '../services/tmdb';

const MovieCard = ({ movie, onClick, onPlay }) => {
    const backdropUrl = movie.backdrop_path
        ? `${imageSize.backdrop.medium}${movie.backdrop_path}`
        : movie.poster_path
            ? `${imageSize.poster.medium}${movie.poster_path}`
            : 'https://via.placeholder.com/300x170?text=No+Image';

    const matchPercentage = Math.floor(movie.vote_average * 10);
    const year = movie.release_date?.split('-')[0] || movie.first_air_date?.split('-')[0] || '';

    // Get genre names from genre_ids (if available)
    const genreMap = {
        28: 'Action',
        12: 'Adventure',
        16: 'Animation',
        35: 'Comedy',
        80: 'Crime',
        99: 'Documentary',
        18: 'Drama',
        10751: 'Family',
        14: 'Fantasy',
        36: 'History',
        27: 'Horror',
        10402: 'Music',
        9648: 'Mystery',
        10749: 'Romance',
        878: 'Sci-Fi',
        53: 'Thriller',
        10752: 'War',
        37: 'Western',
    };

    const genres = movie.genre_ids
        ? movie.genre_ids.slice(0, 3).map((id) => genreMap[id]).filter(Boolean)
        : movie.genres
            ? movie.genres.slice(0, 3).map((g) => g.name)
            : [];

    const handlePlayClick = (e) => {
        e.stopPropagation();
        if (onPlay) {
            onPlay(movie);
        }
    };

    return (
        <div className="movie-card" onClick={onClick}>
            <div className="card-image-container">
                <img
                    src={backdropUrl}
                    alt={movie.title || movie.name}
                    className="card-image"
                    loading="lazy"
                />
            </div>
            <div className="card-info">
                <div className="card-buttons">
                    <button className="btn-icon play" aria-label="Play" onClick={handlePlayClick}>
                        <FaPlay />
                    </button>
                    <button className="btn-icon" aria-label="Add to My List">
                        <FaPlus />
                    </button>
                    <button className="btn-icon" aria-label="Like">
                        <FaThumbsUp />
                    </button>
                    <button
                        className="btn-icon"
                        style={{ marginLeft: 'auto' }}
                        aria-label="More Info"
                    >
                        <FaChevronDown />
                    </button>
                </div>
                <div className="card-meta">
                    <span className="card-match">{matchPercentage}% Match</span>
                    <span className="card-rating">U/A 13+</span>
                    <span>{year}</span>
                </div>
                {genres.length > 0 && (
                    <div className="card-genres">
                        {genres.map((genre, index) => (
                            <span key={index}>{genre}</span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MovieCard;

