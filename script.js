const menuItems = [
  { name: "Smoked Boudin Links", price: "$9", desc: "House-spiced pork and rice links with Creole mustard." },
  { name: "Boudin Balls", price: "$10", desc: "Crispy golden bites served with house remoulade." },
  { name: "Crawfish Étouffée", price: "$14", desc: "Rich dark-roux gravy over steamed Louisiana rice." },
  { name: "Gator Bites", price: "$13", desc: "Flash-fried tenderloin served with comeback sauce." }
];

const menuContainer = document.getElementById("menu-container");
if (menuContainer) {
  menuContainer.innerHTML = menuItems
    .map(
      (item) => `
        <div class="col-12 col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                <h3 class="h5 card-title mb-0">${item.name}</h3>
                <span class="badge text-bg-success">${item.price}</span>
              </div>
              <p class="card-text text-muted small mb-0">${item.desc}</p>
            </div>
          </div>
        </div>
      `
    )
    .join("");
}

const weatherEl = document.getElementById("weather");
if (weatherEl) {
  weatherEl.textContent = "Patio Weather: Warm & breezy — great day for boudin!";
}