const allStars = document.querySelectorAll('.star');
const ratingInput = document.getElementById('starRatingValue'); // Hidden input for rating

allStars.forEach((star) => {
    star.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent the button from submitting the form
        const starId = parseInt(star.id); // Get the star's id as a number
        ratingInput.value = starId;      // Set the hidden input's value to the star's id
        console.log(`Selected Rating: ${starId}`);

        // Update star visuals
        allStars.forEach((s) => {
            if (parseInt(s.id) <= starId) {
                s.innerHTML = '&#9733;'; // Filled star
            } else {
                s.innerHTML = '&#9734;'; // Empty star
            }
        });
    });
});
