/**
 * @module ui
 * Handles all DOM mutations, view routing, and dynamic rendering.
 */

/**
 * Toggles visibility of page views for SPA routing.
 * @param {string} pageId - The DOM ID of the target view container.
 */
export function showPage(pageId) {
    document.querySelectorAll('.page-view').forEach(page => {
        page.classList.add('hidden');
    });
    document.getElementById(pageId).classList.remove('hidden');
}

/**
 * Mounts the error state to the designated DOM node.
 * @param {HTMLElement} element - The target node for the error message.
 * @param {string} message - The exception message to display.
 */
export function showError(element, message) {
    element.innerText = `⚠️ ${message}`;
    element.classList.remove('hidden');
}

/**
 * Parses the API payload and constructs the provider result cards.
 * @param {Array<Object>} providers - Array of healthcare provider data.
 * @param {string} specialist - The requested specialty for context setting.
 */
export function displayResults(providers, specialist) {
    const resultsContainer = document.getElementById('results');
    
    // Clear previous view state
    resultsContainer.innerHTML = `<h3>Recommended ${specialist}s:</h3>`;

    if (!providers || providers.length === 0) {
        resultsContainer.innerHTML += '<p>No specialists found in this operational area.</p>';
        return;
    }

    // Construct Document Fragments for performance (prevents multiple reflows)
    const fragment = document.createDocumentFragment();

    providers.forEach(doc => {
        const card = document.createElement('div');
        card.className = 'doctor-card';
        
        const linkHTML = doc.place_link 
            ? `<a href="${doc.place_link}" target="_blank" rel="noopener noreferrer">🗺️ View on Map</a>` 
            : '';

        card.innerHTML = `
            <h4>${doc.name || 'Unnamed Clinic'}</h4>
            <p>📍 ${doc.full_address || doc.address || 'Address not listed'}</p>
            <p>📞 ${doc.phone_number || 'No phone provided'}</p>
            <p>${linkHTML}</p>
        `;
        fragment.appendChild(card);
    });

    resultsContainer.appendChild(fragment);
}

// ... (Health Radar logic remains similar, but ensure variables use block-scoping `let` or `const` instead of generic vars)
