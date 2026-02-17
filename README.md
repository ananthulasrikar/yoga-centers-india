# Yoga Centers in India 🧘

An interactive map showcasing yoga centers across different states in India. This project provides a visual and easy way to discover yoga centers, ashrams, and wellness institutes throughout the country.

## 🌟 Features

- **Interactive Map**: Explore yoga centers on an interactive map powered by Leaflet.js
- **Filter by State**: Easily filter centers by state to find locations near you
- **Detailed Information**: Click on any marker to view detailed information about each center
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **20+ Yoga Centers**: Curated list of renowned yoga centers across India

## 🚀 Live Demo

Visit the live website: [https://ananthulasrikar.github.io/yoga-centers-india/](https://ananthulasrikar.github.io/yoga-centers-india/)

## 📍 Covered States

The map includes yoga centers from the following states:
- Maharashtra
- Karnataka
- Tamil Nadu
- Kerala
- Delhi NCR
- Uttarakhand
- Goa
- West Bengal
- Rajasthan
- Gujarat
- Bihar
- Puducherry
- Haryana

## 🛠️ Technologies Used

- **HTML5**: Structure and content
- **CSS3**: Styling and responsive design
- **JavaScript**: Interactive functionality
- **Leaflet.js**: Open-source mapping library
- **OpenStreetMap**: Map tiles and data

## 💻 Local Development

1. Clone the repository:
```bash
git clone https://github.com/ananthulasrikar/yoga-centers-india.git
cd yoga-centers-india
```

2. Open `index.html` in your web browser:
```bash
# On macOS
open index.html

# On Linux
xdg-open index.html

# On Windows
start index.html
```

Or use a simple HTTP server:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server package)
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## 📝 Adding New Yoga Centers

To add a new yoga center to the map:

1. Open `data.js`
2. Add a new entry to the `yogaCenters` array with the following format:

```javascript
{
    name: "Center Name",
    lat: 12.3456,  // Latitude
    lng: 78.9012,  // Longitude
    state: "State Name",
    city: "City Name",
    address: "Full Address",
    type: "Type of Center",  // e.g., "Ashram", "Wellness Center", "Traditional Yoga"
    description: "Brief description of the center"
}
```

3. Save the file and refresh the page

## 🤝 Contributing

Contributions are welcome! If you know of yoga centers that should be added to the map:

1. Fork the repository
2. Add the yoga center details to `data.js`
3. Test the map locally
4. Submit a pull request with a description of the centers you've added

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Thanks to all the yoga centers and ashrams for their contribution to promoting yoga and wellness
- OpenStreetMap contributors for map data
- Leaflet.js community for the excellent mapping library

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

Made with ❤️ for the yoga community in India
