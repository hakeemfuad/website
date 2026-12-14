function navigateToPage(url) {
    document.body.style.opacity = '0';
    setTimeout(() => {
        window.location.href = url;
    }, 0); // 1.0s delay to match your CSS transition
}

document.addEventListener ('DOMContentLoaded', () => {
    const referrerUrl = document.referrer;
    const currentOrigin = window.location.origin;
    const cameFromLandingPage = referrerUrl.startsWith(currentOrigin) &&
        (referrerUrl === currentOrigin + '/' || referrerUrl.endsWith('/index.html'));
    const isRefresh = performance.navigation.type === performance.navigation.TYPE_RELOAD;

    if (cameFromLandingPage && !isRefresh) {
        document.body.style.opacity = '1';
    } else {
        document.body.style.transition = 'none';
        document.body.style.opacity = '1'
    }
});