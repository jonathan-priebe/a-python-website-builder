// Global state
let currentWebsite = null;

// DOM Elements
const createWebsiteForm = document.getElementById('createWebsiteForm');
const websitesList = document.getElementById('websitesList');
const editorSection = document.getElementById('editorSection');
const currentWebsiteName = document.getElementById('currentWebsiteName');
const htmlEditor = document.getElementById('htmlEditor');
const editTitle = document.getElementById('editTitle');
const editDescription = document.getElementById('editDescription');
const saveWebsiteBtn = document.getElementById('saveWebsite');
const previewWebsiteBtn = document.getElementById('previewWebsite');
const closeEditorBtn = document.getElementById('closeEditor');
const messageBox = document.getElementById('messageBox');

// Tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;

        // Update active tab button
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update active tab pane
        document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
        document.getElementById(`${tabName}Tab`).classList.add('active');
    });
});

// Show message
function showMessage(message, type = 'info') {
    messageBox.textContent = message;
    messageBox.className = `message-box ${type}`;
    messageBox.style.display = 'block';

    setTimeout(() => {
        messageBox.style.display = 'none';
    }, 3000);
}

// Load websites
async function loadWebsites() {
    try {
        const response = await fetch('/api/websites');
        const websites = await response.json();

        if (websites.length === 0) {
            websitesList.innerHTML = '<p class="loading">Noch keine Websites erstellt.</p>';
            return;
        }

        websitesList.innerHTML = '';
        websites.forEach(website => {
            const card = createWebsiteCard(website);
            websitesList.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading websites:', error);
        showMessage('Fehler beim Laden der Websites', 'error');
    }
}

// Create website card
function createWebsiteCard(website) {
    const card = document.createElement('div');
    card.className = 'website-card';

    card.innerHTML = `
        <h3>${website.config.title || website.name}</h3>
        <p>${website.config.description || 'Keine Beschreibung'}</p>
        <div class="actions">
            <button class="btn btn-edit" onclick="editWebsite('${website.name}')">Bearbeiten</button>
            <button class="btn btn-info" onclick="previewWebsiteByName('${website.name}')">Vorschau</button>
            <button class="btn btn-danger" onclick="deleteWebsite('${website.name}')">Löschen</button>
        </div>
    `;

    return card;
}

// Create website
createWebsiteForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(createWebsiteForm);
    const data = {
        name: formData.get('name'),
        title: formData.get('title'),
        description: formData.get('description')
    };

    try {
        const response = await fetch('/api/websites', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            showMessage('Website erfolgreich erstellt!', 'success');
            createWebsiteForm.reset();
            loadWebsites();
        } else {
            showMessage(result.error || 'Fehler beim Erstellen der Website', 'error');
        }
    } catch (error) {
        console.error('Error creating website:', error);
        showMessage('Fehler beim Erstellen der Website', 'error');
    }
});

// Edit website - redirect to visual editor
function editWebsite(websiteName) {
    window.location.href = `/websites/${websiteName}/edit`;
}

// Save website
saveWebsiteBtn.addEventListener('click', async () => {
    if (!currentWebsite) return;

    const data = {
        html: htmlEditor.value,
        config: {
            name: currentWebsite,
            title: editTitle.value,
            description: editDescription.value,
            theme: 'default'
        }
    };

    try {
        const response = await fetch(`/api/websites/${currentWebsite}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            showMessage('Website erfolgreich gespeichert!', 'success');
            loadWebsites();
        } else {
            showMessage(result.error || 'Fehler beim Speichern der Website', 'error');
        }
    } catch (error) {
        console.error('Error saving website:', error);
        showMessage('Fehler beim Speichern der Website', 'error');
    }
});

// Preview website
previewWebsiteBtn.addEventListener('click', () => {
    if (currentWebsite) {
        window.open(`/preview/${currentWebsite}`, '_blank');
    }
});

// Preview website by name
function previewWebsiteByName(websiteName) {
    window.open(`/preview/${websiteName}`, '_blank');
}

// Close editor
closeEditorBtn.addEventListener('click', () => {
    editorSection.style.display = 'none';
    currentWebsite = null;
});

// Delete website
async function deleteWebsite(websiteName) {
    if (!confirm(`Möchtest du die Website "${websiteName}" wirklich löschen?`)) {
        return;
    }

    try {
        const response = await fetch(`/api/websites/${websiteName}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (response.ok) {
            showMessage('Website erfolgreich gelöscht!', 'success');
            loadWebsites();

            if (currentWebsite === websiteName) {
                editorSection.style.display = 'none';
                currentWebsite = null;
            }
        } else {
            showMessage(result.error || 'Fehler beim Löschen der Website', 'error');
        }
    } catch (error) {
        console.error('Error deleting website:', error);
        showMessage('Fehler beim Löschen der Website', 'error');
    }
}

// Initialize
loadWebsites();
