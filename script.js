// Newsletter Form Handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('newsletter-form');
    const successMessage = document.getElementById('success-message');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        
        // Basic validation
        if (!name.trim() || !email.trim()) {
            alert('Please fill in all fields');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Simulate form submission
        console.log('Form submitted:', { name, email });
        
        // Show success message
        form.style.display = 'none';
        successMessage.classList.add('show');
        
        // Optional: Reset form after a delay
        setTimeout(function() {
            form.reset();
            form.style.display = 'flex';
            successMessage.classList.remove('show');
        }, 5000);
    });
    
    // Add input animation on focus
    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.parentElement.style.transition = 'transform 250ms ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.parentElement.style.transform = 'scale(1)';
        });
    });
});
