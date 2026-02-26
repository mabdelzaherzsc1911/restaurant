function showOffer() {
  const offer = document.getElementById('offerText');

  // If the offer is already visible, hide it
  if (offer.style.display === 'block') {
    offer.style.display = 'none';
  } else {
    offer.textContent = "🔥 Get 2 Big Macs for $6! Limited time only.";
    offer.style.display = 'block';
  }
}
