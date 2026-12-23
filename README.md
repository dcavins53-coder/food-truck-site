# Bayou Boudin & Bites

## Endpoint
https://api.open-meteo.com/v1/forecast  (Open-Meteo, GET)

## What I changed using the docs
I added `&wind_speed_unit=mph&timezone=auto`.
Before: Wind speed was in `km/h` and the observation time was in `GMT` (`2026-11-20T15:30`).
After: Wind speed is in `mp/h` and the observation time is in local Oakdale, LA time `CST` (`2026-11-20T09:30`).

## Live site
https://username.github.io/truck-weather/
## What changes at each breakpoint

- **Phones (< 768px):** Single-column stacked layout for the menu and "Visit us" cards (`flex-column`), centered section headings, and tighter padding (`py-4 px-3`).
- **md (768px):** Switches "Visit us" to side-by-side columns (`flex-md-row`), left-aligns section headings (`text-md-start`), and increases vertical padding (`py-md-5`) and card spacing (`g-md-4`).
- **lg (992px):** Increases horizontal padding inside the main container (`px-lg-5`) and expands to the full desktop spacing across the menu grid.