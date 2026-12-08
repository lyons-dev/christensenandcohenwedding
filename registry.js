const registryForm = document.getElementById('registryForm');
const registryStatus = document.getElementById('registry-status');
const submitButton = registryForm.querySelector('[type="submit"]');

// Retrieve registry availability
async function loadRegistry() {
    try {
        const response = await fetch('/api/registry');

        if (response.status === 401) {
            window.location.href = '/login.html';
            return false;
        }

        if (!response.ok) {
            throw new Error('Could not retrieve registry.');
        }

        const items = await response.json();

        items.forEach(function(item) {
            const checkbox = document.getElementById(item.itemId);

            if (checkbox) {
                const unavailable = item.reserved && !item.unlimited;

                checkbox.hidden = unavailable;
                checkbox.disabled = unavailable;

                if (unavailable) {
                    checkbox.checked = false;
                }
            }
        });

        return true;

    } catch (error) {
        registryStatus.textContent = error.message;
        return false;
    }
}

// Register selected gifts
registryForm.addEventListener('submit', async function(event) {
    event.preventDefault();

    const selectedItems = Array.from(
        registryForm.querySelectorAll(
            'input[type="checkbox"]:checked:not(:disabled)'
        )
    ).map(function(checkbox) {
        return checkbox.id;
    });

    if (selectedItems.length === 0) {
        registryStatus.textContent =
            'Please select at least one registry item.';
        return;
    }

    submitButton.disabled = true;

    try {
        const response = await fetch('/api/registry', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                items: selectedItems
            })
        });

        if (response.status === 401) {
            window.location.href = '/login.html';
            return;
        }

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        let message = '';

        if (result.selected.length > 0) {
            message = 'Thank you! You selected: ' +
                result.selected.join(', ') + '.';
        }

        if (result.unavailable.length > 0) {
            message += ' No longer available: ' +
                result.unavailable.join(', ') + '.';
        }

        registryStatus.textContent = message.trim();

        registryForm.reset();

        // Refresh registry availability from MongoDB
        await loadRegistry();

    } catch (error) {
        registryStatus.textContent = error.message;

    } finally {
        submitButton.disabled = false;
    }
});

// Load availability when the page opens
submitButton.disabled = true;

loadRegistry().then(function(success) {
    submitButton.disabled = !success;
});