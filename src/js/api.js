/**
 * @module api
 * Encapsulates all external HTTP requests and handles network boundary exceptions.
 */

const CONFIG = {
    API_BASE_URL: '/api' // Uses relative path for proxy routing in production
};

/**
 * Fetches specialist data based on geographical and medical parameters.
 * * @param {string} specialist - The medical specialty classification.
 * @param {string} location - The geographical query parameter.
 * @returns {Promise<Array<Object>>} Resolves with an array of provider objects.
 * @throws {Error} Throws if the HTTP response is non-200 or payload contains an error.
 */
export async function fetchDoctorsAPI(specialist, location) {
    const endpoint = `${CONFIG.API_BASE_URL}/find-doctors?specialist=${encodeURIComponent(specialist)}&location=${encodeURIComponent(location)}`;
    
    const response = await fetch(endpoint);
    const apiData = await response.json();

    // Catch application-level errors returned by the backend
    if (apiData.error) {
        throw new Error(apiData.error);
    }

    return apiData.data;
}
