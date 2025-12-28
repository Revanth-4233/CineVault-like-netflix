import { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import MovieCard from './MovieCard';
import Top10Card from './Top10Card';

const ContentRow = ({ title, movies, isTop10 = false, onMovieClick, onPlay }) => {
    const sliderRef = useRef(null);

    const scroll = (direction) => {
        if (sliderRef.current) {
            const scrollAmount = sliderRef.current.clientWidth * 0.8;
            sliderRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    if (!movies || movies.length === 0) return null;

    return (
        <section className="content-row">
            <div className="row-header">
                <h2 className="row-title">{title}</h2>
            </div>
            <div className="row-container">
                <button
                    className="slider-arrow left"
                    onClick={() => scroll('left')}
                    aria-label="Scroll left"
                >
                    <FaChevronLeft />
                </button>
                <div className="row-slider" ref={sliderRef}>
                    {isTop10
                        ? movies.slice(0, 10).map((movie, index) => (
                            <Top10Card
                                key={movie.id}
                                movie={movie}
                                rank={index + 1}
                                onClick={() => onMovieClick(movie)}
                                onPlay={onPlay}
                            />
                        ))
                        : movies.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                                onClick={() => onMovieClick(movie)}
                                onPlay={onPlay}
                            />
                        ))}
                </div>
                <button
                    className="slider-arrow right"
                    onClick={() => scroll('right')}
                    aria-label="Scroll right"
                >
                    <FaChevronRight />
                </button>
            </div>
        </section>
    );
};

export default ContentRow;

