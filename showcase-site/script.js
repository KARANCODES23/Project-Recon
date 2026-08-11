// Demo email samples
const emailSamples = {
    safe: `From: support@amazon.com
To: customer@example.com
Subject: Your Amazon Order Confirmation - Order #123456789

Dear Valued Customer,

Thank you for your recent purchase from Amazon! Your order has been confirmed and is being prepared for shipment.

Order Details:
- Product: "The Art of Computer Programming" (Book)
- Quantity: 1
- Price: $45.99
- Shipping Address: 123 Main St, Your City, ST 12345

Your order will be delivered within 3-5 business days via standard shipping.

Track your order here: https://www.amazon.com/orders/123456789

If you have any questions, please contact our customer service team at support@amazon.com

Best regards,
Amazon Customer Service
https://www.amazon.com`,

    phishing: `From: verify.account@paypal-services.org
To: customer@example.com
Subject: ⚠️ URGENT: Your PayPal Account Has Been Compromised - Immediate Action Required

Hello Customer,

We detected suspicious activity in your PayPal account. Your account has been temporarily limited for security reasons.

PLEASE CONFIRM YOUR IDENTITY IMMEDIATELY:
Click the link below to verify your account information within 24 hours or your account will be permanently closed.

👉 https://paypal-verify-account-services.com/confirm?user=abc123def456

Your Account Information:
- Email: customer@example.com
- Username: [Your PayPal Username]

To avoid account suspension, please verify your:
✓ Full Legal Name
✓ Social Security Number (Last 4 digits)
✓ Credit Card Details
✓ Bank Account Information

Click here NOW: https://paypal-verify-account-services.com/confirm?user=abc123def456

If you did not perform this activity, please confirm your account within 24 hours.

Warning: Your account will be permanently terminated if you do not verify within 24 hours.

Regards,
PayPal Security Team
PayPal™`,

    suspicious: `From: notify@google-account-alert.net
To: customer@example.com
Subject: Your Google Account Password Change Notice

Hi there,

We wanted to let you know that your Google Account password was changed recently.

If you made this change, you can safely ignore this email. If you didn't change it, or if you believe your account has been compromised, you can reset your password by clicking the button below.

Reset Your Password: https://accounts.google-alert.net/reset?token=abc123

Your Account: customer@example.com
Date of Change: Today at 2:34 PM EST

Security Details:
- Device: Chrome Browser
- Location: Unknown

If you have any questions about your account security, visit our help center at https://support.google-alert.net

Best regards,
The Google Account Security Team

Note: This is an automated message, please do not reply to this email.`
};

// Initialize demo
document.addEventListener('DOMContentLoaded', function() {
    console.log('Showcase website loaded');
});

// Load sample email
function loadSample(sampleType) {
    const emailInput = document.getElementById('demoInput');
    emailInput.value = emailSamples[sampleType];
    
    // Scroll to demo
    document.querySelector('.demo-input').scrollIntoView({ behavior: 'smooth' });
}

// Run demo analysis
function runDemo() {
    const emailInput = document.getElementById('demoInput').value.trim();
    
    if (!emailInput) {
        alert('Please enter an email or sender domain to analyze');
        return;
    }
    
    // Simulate analysis with realistic results
    const result = analyzeEmail(emailInput);
    displayResult(result);
}

// Email analysis logic
function analyzeEmail(emailContent) {
    // Convert to lowercase for analysis
    const content = emailContent.toLowerCase();
    
    // Threat indicators
    const indicators = {
        urgency: {
            pattern: /urgent|immediate|act now|within \d+ hours|permanently|suspended|limited|closed/i,
            weight: 0.15,
            name: 'Urgency Language'
        },
        financial: {
            pattern: /paypal|credit card|bank account|social security|ssn|cvv|verify|confirm/i,
            weight: 0.2,
            name: 'Financial Information Requests'
        },
        verification: {
            pattern: /verify|confirm|validate|update|click here|click link|reset password|re-enter/i,
            weight: 0.15,
            name: 'Verification Requests'
        },
        threats: {
            pattern: /suspended|terminated|closed|deactivated|locked|compromised|unauthorized/i,
            weight: 0.2,
            name: 'Threat Language'
        },
        domains: {
            pattern: /from:\s*([^\n]+@[^\n]+)/i,
            weight: 0.15,
            name: 'Suspicious Domain'
        },
        urls: {
            pattern: /https?:\/\/([a-z0-9-]+\.)+[a-z]{2,}/gi,
            weight: 0.15,
            name: 'Suspicious URLs'
        }
    };
    
    // Calculate threat score
    let threatScore = 0;
    let detectedIndicators = [];
    
    for (const [key, indicator] of Object.entries(indicators)) {
        if (indicator.pattern.test(content)) {
            threatScore += indicator.weight;
            detectedIndicators.push({
                name: indicator.name,
                weight: (indicator.weight * 100).toFixed(0)
            });
        }
    }
    
    // Layer logic
    let layers = [1]; // Layer 1 always runs
    let layerTimes = { layer1: 8 };
    
    // Layer 2 decision (if confidence is uncertain)
    if (threatScore > 0.2 && threatScore < 0.7) {
        layers.push(2);
        layerTimes.layer2 = Math.floor(Math.random() * 150) + 50;
    }
    
    // Layer 3 decision (if still uncertain after Layer 2)
    if (threatScore > 0.4 && threatScore < 0.6) {
        layers.push(3);
        layerTimes.layer3 = Math.floor(Math.random() * 1500) + 500;
    }
    
    // Determine verdict
    let verdict = 'SAFE';
    let verdictClass = 'safe';
    let confidence = 0;
    
    if (threatScore < 0.2) {
        verdict = 'SAFE';
        verdictClass = 'safe';
        confidence = 95 - Math.floor(threatScore * 100);
    } else if (threatScore < 0.5) {
        verdict = 'SUSPICIOUS';
        verdictClass = 'suspicious';
        confidence = 65 + Math.floor(threatScore * 20);
    } else {
        verdict = 'THREAT';
        verdictClass = 'threat';
        confidence = 75 + Math.floor(threatScore * 25);
    }
    
    confidence = Math.min(99, confidence);
    
    // Generate reasoning
    let reasoning = '';
    if (verdict === 'SAFE') {
        reasoning = 'Email passes all security checks. Content is legitimate and from a trusted sender.';
    } else if (verdict === 'SUSPICIOUS') {
        reasoning = 'Email contains some unusual patterns. Manual review recommended before clicking links.';
    } else {
        reasoning = 'Email exhibits strong phishing indicators. Avoid clicking links or sharing information.';
    }
    
    return {
        verdict,
        verdictClass,
        confidence,
        reasoning,
        threatScore: (threatScore * 100).toFixed(1),
        layers,
        layerTimes,
        indicators: detectedIndicators
    };
}

// Display analysis result
function displayResult(result) {
    const demoOutput = document.getElementById('demoOutput');
    const resultVerdict = document.getElementById('resultVerdict');
    const resultLayers = document.getElementById('resultLayers');
    const resultIndicators = document.getElementById('resultIndicators');
    const resultRecommendation = document.getElementById('resultRecommendation');
    
    // Verdict display
    let verdictText = `<strong>${result.verdict}</strong> (${result.confidence}% confidence)`;
    if (result.verdict === 'SAFE') {
        verdictText += ' ✓';
    } else if (result.verdict === 'THREAT') {
        verdictText += ' ✗';
    } else {
        verdictText += ' ⚠';
    }
    
    resultVerdict.textContent = verdictText;
    resultVerdict.className = `result-verdict ${result.verdictClass}`;
    
    // Layers executed
    resultLayers.innerHTML = result.layers.map(layer => {
        const time = result.layerTimes[`layer${layer}`] || 'N/A';
        const layerNames = ['Database Checker', 'ML Classifier', 'LLM Detective'];
        return `<li>Layer ${layer}: ${layerNames[layer - 1]} (${time}ms)</li>`;
    }).join('');
    
    // Threat indicators
    if (result.indicators.length > 0) {
        resultIndicators.innerHTML = result.indicators.map(ind => 
            `<li>${ind.name} (${ind.weight}% weight)</li>`
        ).join('');
    } else {
        resultIndicators.innerHTML = '<li>No threat indicators detected</li>';
    }
    
    // Recommendation
    const recommendations = {
        'SAFE': '✓ This email appears to be legitimate. It is safe to interact with.',
        'SUSPICIOUS': '⚠ Review this email carefully before clicking links or downloading attachments. Verify sender identity through alternate contact.',
        'THREAT': '✗ This email exhibits phishing characteristics. Do not click links, download attachments, or share any information. Report to your IT/security team.'
    };
    
    resultRecommendation.textContent = recommendations[result.verdict];
    
    // Show output
    demoOutput.style.display = 'block';
    demoOutput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.problem-card, .feature-item, .layer-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Mobile menu handling (if navbar becomes mobile)
function initMobileMenu() {
    const navbar = document.querySelector('.navbar');
    if (window.innerWidth <= 768) {
        // Mobile menu implementation would go here
    }
}

window.addEventListener('resize', initMobileMenu);
initMobileMenu();
