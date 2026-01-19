// Get current domain
function getCurrentDomain() {
    return window.location.hostname;
}

// Display domain on the page
function displayDomain() {
    const domainNameElement = document.getElementById('domainName');
    const domain = getCurrentDomain();
    
    if (domainNameElement) {
        domainNameElement.textContent = domain;
    }
}

// GET IN TOUCH button click event
function setupGetInTouchButton() {
    const button = document.getElementById('getInTouchBtn');
    
    if (button) {
        button.addEventListener('click', function() {
            // Create email link
            const email = 'jamesneosimons@gmail.com';
            const domain = getCurrentDomain();
            const subject = encodeURIComponent(`Domain Inquiry: ${domain}`);
            const body = encodeURIComponent(`Hello,\n\nI am interested in the domain ${domain} and would like to know more information.\n\nThank you!`);
            const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
            
            // Open email client
            window.location.href = mailtoLink;
        });
    }
}

// Execute when page loads
document.addEventListener('DOMContentLoaded', function() {
    displayDomain();
    setupGetInTouchButton();
});

// If DOM is already loaded, execute immediately
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        displayDomain();
        setupGetInTouchButton();
    });
} else {
    displayDomain();
    setupGetInTouchButton();
}
