const rsvpForm = document.getElementById("rsvp-form");
const rsvpStatus = document.getElementById("rsvp-status");
const rsvpStorageKey = "weddingRsvps";

rsvpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const dietaryRestrictions = [];
    if (document.getElementById("vegan").checked) {
        dietaryRestrictions.push("Vegan");
    }
    if (document.getElementById("vegetarian").checked) {
        dietaryRestrictions.push("Vegetarian");
    }
    if (document.getElementById("gluten-free").checked) {
        dietaryRestrictions.push("Gluten-Free");
    }
    if (document.getElementById("nut-allergy").checked) {
        dietaryRestrictions.push("Nut Allergy");
    }
    const rsvp = {
        guestName: rsvpForm.elements.guestName.value.trim(),
        attending: rsvpForm.elements.attendance.value,
        bringingGuest: rsvpForm.elements.guest.value,
        dietaryRestrictions: dietaryRestrictions,
        song: document.getElementById("song").value.trim(),
        artist: document.getElementById("artist").value.trim()
    };
    try {
        const savedRsvps = localStorage.getItem(rsvpStorageKey);
        let rsvps = [];
        if (savedRsvps) {
            rsvps = JSON.parse(savedRsvps);
            if (!Array.isArray(rsvps)) {
                throw new Error("Saved RSVP data is not in the expected format.");
            }
        }
        rsvps.push(rsvp);
        localStorage.setItem(rsvpStorageKey, JSON.stringify(rsvps));
        rsvpStatus.textContent = "Thank you, " + rsvp.guestName + "! Your RSVP has been saved.";
        rsvpForm.reset();
    } catch (error) {
        rsvpStatus.textContent = "Could not save your RSVP: " + error.message;
    }
});