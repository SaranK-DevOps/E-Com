// This file manages the checkout process, including form validation and submission of user data.

document.addEventListener('DOMContentLoaded', function() {
    const checkoutForm = document.getElementById('checkout-form');

    checkoutForm.addEventListener('submit', function(event) {
        event.preventDefault();
        if (validateForm()) {
            submitForm();
        }
    });

    function validateForm() {
        const name = document.getElementById('name').value;
        const address = document.getElementById('address').value;
        const paymentInfo = document.getElementById('payment-info').value;

        if (!name || !address || !paymentInfo) {
            alert('Please fill in all fields.');
            return false;
        }
        return true;
    }

    function submitForm() {
        const formData = new FormData(checkoutForm);
        // Here you would typically send the data to your server
        console.log('Form submitted:', Object.fromEntries(formData));
        alert('Checkout successful!');
        // Optionally redirect to a confirmation page
        // window.location.href = 'confirmation.html';
    }
});