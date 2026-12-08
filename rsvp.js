const rsvpForm = document.getElementById('rsvp-form');
const rsvpStatus = document.getElementById('rsvp-status');

const dietaryIds = [
    'vegan',
    'vegetarian',
    'gluten-free',
    'nut-allergy'
];

let plusOneAllowed = false;

// Load guest information and previous RSVP
async function loadRSVP() {
    try {
        const sessionResponse = await fetch('/session');

        if (!sessionResponse.ok) {
            throw new Error('Could not retrieve session.');
        }

        const session = await sessionResponse.json();

        if (!session.loggedIn) {
            window.location.href = '/login.html';
            return;
        }

        document.getElementById('guest-name').value =
            session.firstName + ' ' + session.lastName;

        plusOneAllowed = session.plusOneAllowed;

        const response = await fetch('/api/rsvp');

        if (!response.ok) {
            throw new Error('Could not retrieve RSVP.');
        }

        const rsvp = await response.json();

        // Restore previously submitted RSVP
        if (rsvp) {
            rsvpForm.elements.attendance.value = rsvp.attending;
            rsvpForm.elements.guest.value = rsvp.bringingGuest;

            dietaryIds.forEach(function(id) {
                const checkbox = document.getElementById(id);

                checkbox.checked =
                    rsvp.dietaryRestrictions.includes(checkbox.value);
            });

            document.getElementById('song').value = rsvp.song;
            document.getElementById('artist').value = rsvp.artist;
        }

        updatePlusOne();

        rsvpForm.querySelector('[type="submit"]').disabled = false;

    } catch (error) {
        rsvpStatus.textContent = error.message;
    }
}

// Control whether the guest can select a plus one
function updatePlusOne() {
    const attending = rsvpForm.elements.attendance.value;

    const yesOption = rsvpForm.querySelector(
        'input[name="guest"][value="yes"]'
    );

    if (!plusOneAllowed || attending === 'no') {
        yesOption.disabled = true;
        rsvpForm.elements.guest.value = 'no';
    } else {
        yesOption.disabled = false;
    }
}

// Update plus-one availability when attendance changes
rsvpForm.querySelectorAll('input[name="attendance"]')
    .forEach(function(input) {
        input.addEventListener('change', updatePlusOne);
    });

// Submit RSVP
rsvpForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const dietaryRestrictions = [];

    dietaryIds.forEach(function(id) {
        const checkbox = document.getElementById(id);

        if (checkbox.checked) {
            dietaryRestrictions.push(checkbox.value);
        }
    });

    const rsvp = {
        attending: rsvpForm.elements.attendance.value,
        bringingGuest: rsvpForm.elements.guest.value,
        dietaryRestrictions: dietaryRestrictions,
        song: document.getElementById('song').value.trim(),
        artist: document.getElementById('artist').value.trim()
    };

    try {
        const response = await fetch('/api/rsvp', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(rsvp)
        });

        if (response.status === 401) {
            window.location.href = '/login.html';
            return;
        }

        const result = await response.json();

        rsvpStatus.textContent = result.message;

    } catch (error) {
        rsvpStatus.textContent = 'Could not save your RSVP.';
        console.error(error);
    }
});

rsvpForm.querySelector('[type="submit"]').disabled = true;

loadRSVP();