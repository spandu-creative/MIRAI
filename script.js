// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navButtons = document.querySelector('.nav-buttons');

    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        navButtons.classList.toggle('active');
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                navMenu.classList.remove('active');
                navButtons.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // ROI Calculator functionality
    const patientRange = document.getElementById('patientRange');
    const staffRange = document.getElementById('staffRange');
    const patientValue = document.getElementById('patientValue');
    const staffValue = document.getElementById('staffValue');
    const calculateBtn = document.getElementById('calculateROI');
    const roiResults = document.getElementById('roiResults');

    // Update displayed values
    patientRange.addEventListener('input', function() {
        patientValue.textContent = this.value + ' patients';
    });

    staffRange.addEventListener('input', function() {
        staffValue.textContent = this.value + ' staff';
    });

    // Calculate ROI
    calculateBtn.addEventListener('click', function() {
        const patients = parseInt(patientRange.value);
        const staff = parseInt(staffRange.value);
        
        // Simple calculation logic
        const monthlyHours = Math.round(patients * 0.5 * 20); // 30 mins per patient, 20 days
        const annualSavings = monthlyHours * 25 * 12; // $25 per hour
        const efficiency = Math.min(Math.round((monthlyHours / 160) * 100), 100); // Based on 160 working hours per month
        
        // Update results
        document.querySelector('#roiResults .result-card:nth-child(1) .result-value').textContent = monthlyHours + ' hours';
        document.querySelector('#roiResults .result-card:nth-child(2) .result-value').textContent = '$' + annualSavings.toLocaleString();
        document.querySelector('#roiResults .result-card:nth-child(3) .result-value').textContent = efficiency + '%';
    });

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all sections and cards
    document.querySelectorAll('section, .automation-card, .summary-card').forEach(el => {
        el.classList.add('fade-out');
        observer.observe(el);
    });

    // Add hover effects to automation cards
    document.querySelectorAll('.automation-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Live activity feed simulation
    const activities = [
        { icon: 'fa-check-circle', text: 'MyMedicare registration completed', time: 'just now', type: 'success' },
        { icon: 'fa-envelope', text: 'Email automation sent', time: '2 min ago', type: 'info' },
        { icon: 'fa-exclamation-triangle', text: 'Billing error detected', time: '5 min ago', type: 'warning' },
        { icon: 'fa-flask', text: 'Test results notified', time: '8 min ago', type: 'success' }
    ];

    function updateActivityFeed() {
        const timeline = document.querySelector('.timeline');
        if (!timeline) return;

        // Add new activity
        const newActivity = activities[Math.floor(Math.random() * activities.length)];
        const activityElement = document.createElement('div');
        activityElement.className = 'timeline-item';
        activityElement.innerHTML = `
            <i