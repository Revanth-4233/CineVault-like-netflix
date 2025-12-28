import { useState, useEffect, useRef } from 'react';
import { FaTimes, FaExpand, FaCompress, FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import { getMovieVideos } from '../services/tmdb';

const VideoPlayer = ({ movie, onClose }) => {
    const [trailerKey, setTrailerKey] = useState(null);
    const [loading, setLoading] = useState(true);
    const [useLocalVideo, setUseLocalVideo] = useState(false);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [progress, setProgress] = useState(0);
    const [showControls, setShowControls] = useState(true);
    const videoRef = useRef(null);
    const containerRef = useRef(null);
    const controlsTimeoutRef = useRef(null);

    // Fetch movie trailer from TMDB
    useEffect(() => {
        const fetchTrailer = async () => {
            if (!movie?.id) {
                setUseLocalVideo(true);
                setLoading(false);
                return;
            }

            try {
                const videosData = await getMovieVideos(movie.id);
                const videos = videosData.results || [];

                // Find official trailer or teaser
                const trailer = videos.find(
                    (v) => v.type === 'Trailer' && v.site === 'YouTube'
                ) || videos.find(
                    (v) => v.type === 'Teaser' && v.site === 'YouTube'
                ) || videos.find(
                    (v) => v.site === 'YouTube'
                );

                if (trailer) {
                    setTrailerKey(trailer.key);
                } else {
                    setUseLocalVideo(true);
                }
            } catch (error) {
                console.error('Error fetching trailer:', error);
                setUseLocalVideo(true);
            } finally {
                setLoading(false);
            }
        };

        fetchTrailer();
    }, [movie?.id]);

    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            } else if (e.key === ' ' && useLocalVideo) {
                e.preventDefault();
                togglePlay();
            } else if (e.key === 'm' && useLocalVideo) {
                toggleMute();
            } else if (e.key === 'f') {
                toggleFullscreen();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose, useLocalVideo]);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            containerRef.current?.requestFullscreen();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen();
            setIsFullscreen(false);
        }
    };

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            const progress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
            setProgress(progress);
        }
    };

    const handleSeek = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        if (videoRef.current) {
            videoRef.current.currentTime = pos * videoRef.current.duration;
        }
    };

    const handleMouseMove = () => {
        setShowControls(true);
        if (controlsTimeoutRef.current) {
            clearTimeout(controlsTimeoutRef.current);
        }
        controlsTimeoutRef.current = setTimeout(() => {
            if (isPlaying) {
                setShowControls(false);
            }
        }, 3000);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (loading) {
        return (
            <div className="video-player-overlay" ref={containerRef}>
                <div className="video-loading">
                    <div className="spinner"></div>
                    <p>Loading {movie?.title || movie?.name}...</p>
                </div>
                <button className="video-close-btn" onClick={onClose}>
                    <FaTimes />
                </button>
            </div>
        );
    }

    // YouTube Trailer Player
    if (trailerKey && !useLocalVideo) {
        return (
            <div
                className="video-player-overlay"
                ref={containerRef}
                onMouseMove={handleMouseMove}
            >
                <iframe
                    className="video-player youtube-player"
                    src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                    title={movie?.title || movie?.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />

                {/* Movie Title Overlay */}
                <div className={`video-title-overlay ${showControls ? 'visible' : ''}`}>
                    <h2>{movie?.title || movie?.name || 'Now Playing'}</h2>
                    <span className="trailer-badge">Official Trailer</span>
                </div>

                {/* Close Button */}
                <button className="video-close-btn" onClick={onClose}>
                    <FaTimes />
                </button>
            </div>
        );
    }

    // Local Video Player (fallback)
    return (
        <div
            className="video-player-overlay"
            ref={containerRef}
            onMouseMove={handleMouseMove}
        >
            <video
                ref={videoRef}
                className="video-player"
                src="/netflix video.mp4"
                autoPlay
                onTimeUpdate={handleTimeUpdate}
                onEnded={() => setIsPlaying(false)}
                onClick={togglePlay}
            />

            {/* Movie Title Overlay */}
            <div className={`video-title-overlay ${showControls ? 'visible' : ''}`}>
                <h2>{movie?.title || movie?.name || 'Now Playing'}</h2>
            </div>

            {/* Controls Overlay */}
            <div className={`video-controls ${showControls ? 'visible' : ''}`}>
                {/* Progress Bar */}
                <div className="video-progress-container" onClick={handleSeek}>
                    <div className="video-progress-bar">
                        <div
                            className="video-progress-filled"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                {/* Control Buttons */}
                <div className="video-controls-buttons">
                    <div className="video-controls-left">
                        <button className="video-control-btn" onClick={togglePlay}>
                            {isPlaying ? <FaPause /> : <FaPlay />}
                        </button>
                        <button className="video-control-btn" onClick={toggleMute}>
                            {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
                        </button>
                        <span className="video-time">
                            {videoRef.current ? formatTime(videoRef.current.currentTime) : '0:00'} /
                            {videoRef.current ? formatTime(videoRef.current.duration || 0) : '0:00'}
                        </span>
                    </div>
                    <div className="video-controls-right">
                        <span className="video-movie-title">{movie?.title || movie?.name}</span>
                        <button className="video-control-btn" onClick={toggleFullscreen}>
                            {isFullscreen ? <FaCompress /> : <FaExpand />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Close Button */}
            <button className="video-close-btn" onClick={onClose}>
                <FaTimes />
            </button>
        </div>
    );
};

export default VideoPlayer;

