// Smooth scroll for the "Vaata kaardil" link (if needed for in-page or any interactive features)
document.addEventListener('DOMContentLoaded', function() {
  const mapLink = document.querySelector('.map-link a');
  if(mapLink) {
    mapLink.addEventListener('click', function(e) {
      // For demonstration, we could intercept and show an embedded map modal or similar.
      // Here, we simply allow the default behavior (opening Google Maps in new tab).
      console.log("Map link clicked: " + this.href);
    });
  }
});

