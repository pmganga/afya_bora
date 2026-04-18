/**
 * @module main
 * Application entry point. Orchestrates state, binds event listeners, and bridges the Data and View layers.
 */

import { fetchDoctorsAPI } from './api.js';
import { showPage, showError, displayResults, loadDailyNews } from './ui.js';

// Application State
const state = {
    isSSOFlow: false,
    currentUser: null,
    currentCountry: null
};

/**
 * Bootstraps the application once the DOM is fully parsed.
 */
document.addEventListener('DOMContentLoaded', () => {
    initializeSession();
    loadDailyNews();
    bindEventDelegation();
});

/**
 * Hydrates the application state from local storage and routes the initial view.
 */
function initializeSession() {
    state.currentUser = localStorage.getItem('afyabora_user');
    
    if (state.currentUser) {
        showPage('user-page');
        document.getElementById('welcome-message').innerText = `Welcome back, ${state.currentUser}!`;
        toggleAuthNav(true);
    } else {
        showPage('home-page');
    }

    detectPlatform();
}

/**
 * Binds DOM events to controller logic.
 */
function bindEventDelegation() {
    // Feature Events
    document.getElementById('searchBtn')?.addEventListener('click', handleProviderSearch);

    // Auth Events
    document.getElementById('main-login-btn')?.addEventListener('click', handleAuthentication);
    document.getElementById('nav-logout-btn')?.addEventListener('click', terminateSession);
    document.getElementById('google-btn')?.addEventListener('click', () => prepareSocialLogin('Google'));
    document.getElementById('apple-btn')?.addEventListener('click', () => prepareSocialLogin('Apple'));

    // UI Routing Events (Wiring up the buttons we just fixed in HTML)
    document.getElementById('nav-home-btn')?.addEventListener('click', () => showPage('home-page'));
    document.getElementById('nav-login-btn')?.addEventListener('click', () => showPage('auth-page'));
    document.getElementById('hero-find-btn')?.addEventListener('click', () => showPage('auth-page'));
}
