// TMDB API Configuration
const API_KEY = '849e453c8985943d1daa70ef983a9f18';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Image size configurations
export const imageSize = {
    backdrop: {
        small: `${IMAGE_BASE_URL}/w300`,
        medium: `${IMAGE_BASE_URL}/w780`,
        large: `${IMAGE_BASE_URL}/w1280`,
        original: `${IMAGE_BASE_URL}/original`,
    },
    poster: {
        small: `${IMAGE_BASE_URL}/w185`,
        medium: `${IMAGE_BASE_URL}/w342`,
        large: `${IMAGE_BASE_URL}/w500`,
        original: `${IMAGE_BASE_URL}/original`,
    },
    profile: {
        small: `${IMAGE_BASE_URL}/w45`,
        medium: `${IMAGE_BASE_URL}/w185`,
        large: `${IMAGE_BASE_URL}/h632`,
        original: `${IMAGE_BASE_URL}/original`,
    },
};

// Genre IDs for filtering
export const genreIds = {
    action: 28,
    adventure: 12,
    animation: 16,
    comedy: 35,
    crime: 80,
    documentary: 99,
    drama: 18,
    family: 10751,
    fantasy: 14,
    history: 36,
    horror: 27,
    music: 10402,
    mystery: 9648,
    romance: 10749,
    scienceFiction: 878,
    thriller: 53,
    war: 10752,
    western: 37,
};

// Helper function to make API requests
const fetchFromTMDB = async (endpoint, params = {}) => {
    const url = new URL(`${BASE_URL}${endpoint}`);
    url.searchParams.append('api_key', API_KEY);
    url.searchParams.append('language', 'en-US');

    Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
    });

    try {
        const response = await fetch(url.toString());
        if (!response.ok) {
            throw new Error(`TMDB API Error: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching from TMDB:', error);
        throw error;
    }
};

// API Functions
export const getTrending = async (mediaType = 'all', timeWindow = 'week') => {
    return fetchFromTMDB(`/trending/${mediaType}/${timeWindow}`);
};

export const getPopularMovies = async (page = 1) => {
    return fetchFromTMDB('/movie/popular', { page });
};

export const getTopRatedMovies = async (page = 1) => {
    return fetchFromTMDB('/movie/top_rated', { page });
};

export const getNowPlayingMovies = async (page = 1) => {
    return fetchFromTMDB('/movie/now_playing', { page });
};

export const getUpcomingMovies = async (page = 1) => {
    return fetchFromTMDB('/movie/upcoming', { page });
};

export const getMoviesByGenre = async (genreId, page = 1) => {
    return fetchFromTMDB('/discover/movie', {
        with_genres: genreId,
        page,
        sort_by: 'popularity.desc',
    });
};

export const getMovieDetails = async (movieId) => {
    return fetchFromTMDB(`/movie/${movieId}`);
};

export const getMovieCredits = async (movieId) => {
    return fetchFromTMDB(`/movie/${movieId}/credits`);
};

export const getMovieImages = async (movieId) => {
    return fetchFromTMDB(`/movie/${movieId}/images`, {
        include_image_language: 'en,null',
    });
};

export const getMovieVideos = async (movieId) => {
    return fetchFromTMDB(`/movie/${movieId}/videos`);
};

export const getSimilarMovies = async (movieId) => {
    return fetchFromTMDB(`/movie/${movieId}/similar`);
};

export const searchMovies = async (query, page = 1) => {
    return fetchFromTMDB('/search/movie', { query, page });
};

// TV Shows
export const getPopularTVShows = async (page = 1) => {
    return fetchFromTMDB('/tv/popular', { page });
};

export const getTVShowsByGenre = async (genreId, page = 1) => {
    return fetchFromTMDB('/discover/tv', {
        with_genres: genreId,
        page,
        sort_by: 'popularity.desc',
    });
};

export const getTVShowDetails = async (tvId) => {
    return fetchFromTMDB(`/tv/${tvId}`);
};

export const getTVShowCredits = async (tvId) => {
    return fetchFromTMDB(`/tv/${tvId}/credits`);
};

export const getTVShowImages = async (tvId) => {
    return fetchFromTMDB(`/tv/${tvId}/images`, {
        include_image_language: 'en,null',
    });
};

// Get all genres
export const getGenres = async () => {
    return fetchFromTMDB('/genre/movie/list');
};

export default {
    getTrending,
    getPopularMovies,
    getTopRatedMovies,
    getNowPlayingMovies,
    getUpcomingMovies,
    getMoviesByGenre,
    getMovieDetails,
    getMovieCredits,
    getMovieImages,
    getMovieVideos,
    getSimilarMovies,
    searchMovies,
    getPopularTVShows,
    getTVShowsByGenre,
    getTVShowDetails,
    getTVShowCredits,
    getTVShowImages,
    getGenres,
    imageSize,
    genreIds,
};
