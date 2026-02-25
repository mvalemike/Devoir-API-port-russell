// Exemple de fonction pour enregistrer une réservation
async function addReservation(event) {
    event.preventDefault();
    const idCatway = new URLSearchParams(window.location.search).get('id');
    
    const data = {
        clientName: document.getElementById('clientName').value,
        boatName: document.getElementById('boatName').value,
        checkIn: document.getElementById('checkIn').value,
        checkOut: document.getElementById('checkOut').value
    };

    const response = await fetch(`http://localhost:3000/api/catways/${idCatway}/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        alert("Réservation enregistrée !");
        location.reload();
    }
}