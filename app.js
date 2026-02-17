// Initialize the map centered on India
const map = L.map('map').setView([20.5937, 78.9629], 5);

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 18,
}).addTo(map);

// Store markers for filtering
let markers = [];
let markerGroup = L.layerGroup().addTo(map);

// Custom icon for yoga centers
const yogaIcon = L.divIcon({
    className: 'custom-icon',
    html: '<div style="background-color: #667eea; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>',
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -15]
});

// Function to create popup content
function createPopupContent(center) {
    return `
        <div class="popup-content">
            <h3>${center.name}</h3>
            <p><strong>City:</strong> ${center.city}</p>
            <p><strong>State:</strong> ${center.state}</p>
            <p class="address">${center.address}</p>
            <p>${center.description}</p>
            <span class="type">${center.type}</span>
        </div>
    `;
}

// Function to add markers to the map
function addMarkers(centers) {
    // Clear existing markers
    markerGroup.clearLayers();
    markers = [];
    
    centers.forEach(center => {
        const marker = L.marker([center.lat, center.lng], { icon: yogaIcon })
            .bindPopup(createPopupContent(center));
        
        markers.push({ marker, center });
        markerGroup.addLayer(marker);
    });
    
    updateCenterCount(centers.length);
}

// Function to update center count
function updateCenterCount(count) {
    document.getElementById('centerCount').textContent = `Showing ${count} yoga center${count !== 1 ? 's' : ''}`;
}

// Populate state filter dropdown
function populateStateFilter() {
    const stateFilter = document.getElementById('stateFilter');
    const states = [...new Set(yogaCenters.map(center => center.state))].sort();
    
    states.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateFilter.appendChild(option);
    });
}

// Filter centers by state
document.getElementById('stateFilter').addEventListener('change', function(e) {
    const selectedState = e.target.value;
    
    if (selectedState === 'all') {
        addMarkers(yogaCenters);
        map.setView([20.5937, 78.9629], 5);
    } else {
        const filteredCenters = yogaCenters.filter(center => center.state === selectedState);
        addMarkers(filteredCenters);
        
        // Center map on filtered results
        if (filteredCenters.length > 0) {
            const bounds = L.latLngBounds(filteredCenters.map(c => [c.lat, c.lng]));
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }
});

// Reset view button
document.getElementById('resetView').addEventListener('click', function() {
    document.getElementById('stateFilter').value = 'all';
    addMarkers(yogaCenters);
    map.setView([20.5937, 78.9629], 5);
});

// Initialize the map with all centers
populateStateFilter();
addMarkers(yogaCenters);
