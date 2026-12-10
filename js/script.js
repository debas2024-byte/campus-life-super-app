// Weather API: request current conditions for Des Moines.
const weather = document.getElementById('weather');
async function loadWeather() {
  weather.textContent = 'Loading weather...';
  try {
    const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=41.59&longitude=-93.62&current=temperature_2m,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph');
    if (!response.ok) throw new Error('Weather request failed');
    const data = await response.json();
    weather.textContent = `${data.current.temperature_2m} °F | Wind: ${data.current.wind_speed_10m} mph`;
  } catch (error) { weather.textContent = 'Weather unavailable. Try refreshing.'; }
}
if (weather) { loadWeather(); document.getElementById('refresh').addEventListener('click', loadWeather); }
// Filter example events when the user types or selects a category.
const search = document.getElementById('event-search');
if (search) {
  const category = document.getElementById('category');
  function filterEvents() {
    let count = 0;
    document.querySelectorAll('.event').forEach(event => {
      const matches = event.textContent.toLowerCase().includes(search.value.trim().toLowerCase()) && (category.value === 'all' || event.dataset.category === category.value);
      event.hidden = !matches; if (matches) count++;
    });
    document.getElementById('event-count').textContent = `${count} events found`;
  }
  search.addEventListener('input', filterEvents); category.addEventListener('change', filterEvents); filterEvents();
}
// Filter campus location links.
const building = document.getElementById('building');
if (building) {
  function filterBuildings() {
    let count = 0;
    document.querySelectorAll('#locations li').forEach(item => { item.hidden = !item.textContent.toLowerCase().includes(building.value.trim().toLowerCase()); if (!item.hidden) count++; });
    document.getElementById('building-count').textContent = `${count} locations found`;
  }
  building.addEventListener('input', filterBuildings); filterBuildings();
}
