import { useState, useEffect } from 'react';
import { FaTimes, FaPlay, FaPlus, FaThumbsUp, FaThumbsDown } from 'react-icons/fa';
import { getMovieDetails, getMovieCredits, getMovieImages, imageSize } from '../services/tmdb';

const MovieModal = ({ movie, onClose, onPlay }) => {
    const [details, setDetails] = useState(null);
    const [credits, setCredits] = useState(null);
    const [images, setImages] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [detailsData, creditsData, imagesData] = await Promise.all([
                    getMovieDetails(movie.id),
                    getMovieCredits(movie.id),
                    getMovieImages(movie.id),
                ]);
                setDetails(detailsData);
                setCredits(creditsData);
                setImages(imagesData);
            } catch (error) {
                console.error('Error fetching movie details:', error);
            } finally {
                setLoading(false);
            }
        };

        if (movie?.id) {
            fetchData();
        }
    }, [movie?.id]);

    useEffect(() => {
        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const handlePlay = () => {
        if (onPlay) {
            onClose();
            onPlay(movie);
        }
    };

    if (!movie) return null;

    const backdropUrl = movie.backdrop_path
        ? `${imageSize.backdrop.large}${movie.backdrop_path}`
        : null;

    const matchPercentage = Math.floor((details?.vote_average || movie.vote_average) * 10);
    const year = movie.release_date?.split('-')[0] || '';
    const runtime = details?.runtime
        ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`
        : '';

    const director = credits?.crew?.find((c) => c.job === 'Director');
    const cast = credits?.cast?.slice(0, 10) || [];
    const genres = details?.genres || [];
    const backdrops = images?.backdrops?.slice(0, 6) || [];
    const posters = images?.posters?.slice(0, 6) || [];

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal">
                <button className="modal-close" onClick={onClose} aria-label="Close">
                    <FaTimes />
                </button>

                <div className="modal-hero">
                    {backdropUrl && (
                        <img
                            src={backdropUrl}
                            alt={movie.title || movie.name}
                            className="modal-backdrop"
                        />
                    )}
                    <div className="modal-hero-overlay"></div>
                    <div className="modal-hero-content">
                        <h2 className="modal-title">{movie.title || movie.name}</h2>
                        <div className="modal-buttons">
                            <button className="btn btn-primary" onClick={handlePlay}>
                                <FaPlay /> Play
                            </button>
                            <button className="btn-icon" aria-label="Add to My List">
                                <FaPlus />
                            </button>
                            <button className="btn-icon" aria-label="Like">
                                <FaThumbsUp />
                            </button>
                            <button className="btn-icon" aria-label="Dislike">
                                <FaThumbsDown />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="modal-body">
                    {loading ? (
                        <div className="flex-center" style={{ padding: '40px' }}>
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <>
                            <div className="modal-info">
                                <div>
                                    <div className="modal-meta">
                                        <span className="modal-match">{matchPercentage}% Match</span>
                                        <span>{year}</span>
                                        <span className="card-rating">U/A 13+</span>
                                        {runtime && <span>{runtime}</span>}
                                        <span className="card-rating">HD</span>
                                    </div>
                                    <p className="modal-description">{details?.overview || movie.overview}</p>
                                </div>
                                <div className="modal-details">
                                    {cast.length > 0 && (
                                        <p>
                                            <span style={{ color: 'var(--netflix-gray)' }}>Cast: </span>
                                            <span>{cast.slice(0, 5).map((c) => c.name).join(', ')}</span>
                                        </p>
                                    )}
                                    {genres.length > 0 && (
                                        <p>
                                            <span style={{ color: 'var(--netflix-gray)' }}>Genres: </span>
                                            <span>{genres.map((g) => g.name).join(', ')}</span>
                                        </p>
                                    )}
                                    {director && (
                                        <p>
                                            <span style={{ color: 'var(--netflix-gray)' }}>Director: </span>
                                            <span>{director.name}</span>
                                        </p>
                                    )}
                                    {details?.tagline && (
                                        <p style={{ fontStyle: 'italic', marginTop: '10px' }}>
                                            "{details.tagline}"
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Cast Section */}
                            {cast.length > 0 && (
                                <div className="modal-section">
                                    <h3 className="modal-section-title">Cast</h3>
                                    <div className="cast-grid">
                                        {cast.map((actor) => (
                                            <div key={actor.id} className="cast-card">
                                                <img
                                                    src={
                                                        actor.profile_path
                                                            ? `${imageSize.profile.medium}${actor.profile_path}`
                                                            : 'https://via.placeholder.com/80x80?text=No+Image'
                                                    }
                                                    alt={actor.name}
                                                    className="cast-image"
                                                />
                                                <p className="cast-name">{actor.name}</p>
                                                <p className="cast-character">{actor.character}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Backdrops Section */}
                            {backdrops.length > 0 && (
                                <div className="modal-section">
                                    <h3 className="modal-section-title">Images</h3>
                                    <div className="images-grid">
                                        {backdrops.map((img, index) => (
                                            <img
                                                key={index}
                                                src={`${imageSize.backdrop.medium}${img.file_path}`}
                                                alt={`Backdrop ${index + 1}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Posters Section */}
                            {posters.length > 0 && (
                                <div className="modal-section">
                                    <h3 className="modal-section-title">Posters</h3>
                                    <div className="images-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))' }}>
                                        {posters.map((img, index) => (
                                            <img
                                                key={index}
                                                src={`${imageSize.poster.medium}${img.file_path}`}
                                                alt={`Poster ${index + 1}`}
                                                style={{ aspectRatio: '2/3' }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MovieModal;
