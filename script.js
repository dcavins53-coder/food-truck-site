// ==========================================
// 1. Live Open-Meteo Weather (Lafayette, LA)
// ==========================================
function getWeatherDescription(code) {
  if (code === 0) return "Clear & Sunny";
  if (code >= 1 && code <= 3) return "Partly Cloudy";
  if (code >= 45 && code <= 48) return "Foggy";
  if (code >= 51 && code <= 67) return "Rainy";
  if (code >= 71 && code <= 77) return "Snowy";
  if (code >= 80 && code <= 82) return "Rain Showers";
  if (code >= 95) return "Thunderstorms";
  return "Live Conditions";
}

async function loadTruckWeather() {
  const weatherEl = document.getElementById("weather");
  if (!weatherEl) return;

  // Lafayette, LA coordinates
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=30.2241&longitude=-92.0198&current=temperature_2m,weather_code&temperature_unit=fahrenheit";

  try {
    weatherEl.textContent = "Loading Lafayette weather...";
    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather request failed");

    const data = await res.json();
    const temp = Math.round(data.current.temperature_2m);
    const condition = getWeatherDescription(data.current.weather_code);

    weatherEl.textContent = `Lafayette, LA: ${temp}°F • ${condition}`;
  } catch (error) {
    console.error("Weather fetch error:", error);
    weatherEl.textContent = "Live weather temporarily unavailable.";
  }
}

// ==========================================
// 2. Responsive Menu Cards (4 Items)
// ==========================================
const menuItems = [
  {
    name: "Classic Pork Boudin",
    price: "$8.99",
    description:
      "Slow-simmered pork, rice, green onions, and Cajun spices stuffed in a crisp natural casing."
  },
  {
    name: "Crawfish Étouffée",
    price: "$14.50",
    description:
      "Tender Louisiana crawfish tails smothered in a rich, buttery golden roux over steamed white rice."
  },
  {
    name: "Boudin Balls",
    price: "$7.99",
    description:
      "Golden-fried bites of our signature boudin served hot with house remoulade sauce."
  },
  {
    name: "Jambalaya Bowl",
    price: "$12.99",
    description:
      "Smoked andouille sausage, seasoned chicken, and the holy trinity cooked in one hearty pot."
  }
];

function renderMenu() {
  const menuContainer = document.getElementById("menu-container");
  if (!menuContainer) return;

  menuContainer.innerHTML = "";

  menuItems.forEach((item) => {
    // Responsive Bootstrap column: 1 per row on phones, 2 at md (768px), 4 at lg (992px)
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-3";

    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <div class="card-body d-flex flex-column">
          <h3 class="card-title h5 fw-bold">${item.name}</h3>
          <p class="card-text text-muted flex-grow-1">${item.description}</p>
          <p class="fw-bold text-success mb-0">${item.price}</p>
        </div>
      </div>
    `;

    menuContainer.appendChild(col);
  });
}

// Run both when the page loads
loadTruckWeather();
renderMenu();