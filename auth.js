// Simple client-side auth for static site
// Password hash (SHA-256 of @gstp970306)
const PASS_HASH = '23f6b37690c9e607537f45adbbc0cc7f2d61c0bc12a1c3f0cfebba86318ac268';

async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function checkPassword(password) {
    const hash = await hashPassword(password);
    return hash === PASS_HASH;
}

function isAuthenticated() {
    return sessionStorage.getItem('handover_auth') === 'true';
}

function setAuthenticated() {
    sessionStorage.setItem('handover_auth', 'true');
}

function requireAuth() {
    if (!isAuthenticated()) {
        // Determine if we're in an iframe
        if (window.self !== window.top) {
            // Inside iframe (main.html), redirect parent
            window.top.location.href = 'index.html';
        } else {
            window.location.href = 'index.html';
        }
    }
}
