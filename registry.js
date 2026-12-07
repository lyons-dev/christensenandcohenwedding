const registryForm = document.getElementById("registry-form");
const registryStatus = document.getElementById("registry-status");
const registryStorageKey = "selectedWeddingRegistryItems";

function getSelectedItems() {
    const savedItems = localStorage.getItem(registryStorageKey);
    if (!savedItems) {
        return [];
    }
    try {
        const parsedItems = JSON.parse(savedItems);
        return Array.isArray(parsedItems) ? parsedItems : [];
    } catch {
        return [];
    }
}

function saveSelectedItems(items) {
    localStorage.setItem(registryStorageKey, JSON.stringify(items));
}

function updateRegistryAvailability() {
    const selectedItems = getSelectedItems();
    document.querySelectorAll('input[name="registry-item"]').forEach((checkbox) => {
        checkbox.disabled = selectedItems.includes(checkbox.value);
    });
    if (selectedItems.length > 0) {
        registryStatus.textContent =
            "Already selected: " + selectedItems.join(", ");
    }
}
if (registryForm) {
    registryForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const newlySelectedItems = Array.from(
            registryForm.querySelectorAll('input[name="registry-item"]:checked')
        ).map((checkbox) => checkbox.value);
        if (newlySelectedItems.length === 0) {
            registryStatus.textContent = "Please select at least one registry item.";
            return;
        }
        const allSelectedItems = getSelectedItems();
        newlySelectedItems.forEach((item) => {
            if (!allSelectedItems.includes(item)) {
                allSelectedItems.push(item);
            }
        });
        saveSelectedItems(allSelectedItems);
        updateRegistryAvailability();
        registryStatus.textContent =
            "Thank you! Your selections have been saved: " +
            newlySelectedItems.join(", ");
        registryForm.reset();
    });
    updateRegistryAvailability();
}