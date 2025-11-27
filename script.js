const API_KEY = "964de1ecac43ddeaec4d3fcbaeea03cf";

const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
    fetchHourly(city);
  }
});

// Fetch current weather
async function fetchWeather(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      alert("City not found!");
      return;
    }

    document.querySelector(".temp").textContent = `${data.main.temp}°C`;
    document.querySelector(".location").textContent = `${data.name}, ${data.sys.country}`;
    document.querySelector(".condition").textContent = data.weather[0].main;

    document.getElementById("wind").textContent = `${data.wind.speed} m/s`;
    document.getElementById("humidity").textContent = `${data.main.humidity}%`;
    document.getElementById("pressure").textContent = `${data.main.pressure} hPa`;

    renderWeeklyDummy();
  } catch (err) {
    console.error(err);
    alert("Failed to fetch weather data.");
  }
}

// Fetch hourly forecast
async function fetchHourly(city) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== "200") {
      alert("Hourly forecast not available.");
      return;
    }

    const labels = data.list.slice(0, 10).map(item =>
      item.dt_txt.split(" ")[1].slice(0, 5)
    );
    const temps = data.list.slice(0, 10).map(item => item.main.temp);

    drawHourlyChart(labels, temps);
  } catch (err) {
    console.error(err);
  }
}

// Chart.js for hourly forecast
let hourlyChart;
function drawHourlyChart(labels, temps) {
  const canvas = document.getElementById("hourlyChart");
  if (!canvas) return; // avoid error if canvas is missing
  const ctx = canvas.getContext("2d");

  if (hourlyChart) hourlyChart.destroy();

  hourlyChart = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Temperature (°C)",
        data: temps,
        borderWidth: 3,
        borderColor: "#4dabf7",
        backgroundColor: "rgba(77,171,247,0.2)",
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: "#fff",
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: "#000" } },
        y: { ticks: { color: "#000" } }
      }
    }
  });
}

// Render weekly dummy cards
function renderWeeklyDummy() {
  const weekly = document.getElementById("weekly-list");
  if (!weekly) return; // avoid error if element is missing
  weekly.innerHTML = "";

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  days.forEach((day) => {
    weekly.innerHTML += `
      <div class="weekly-item">
        <img src="https://cdn-icons-png.flaticon.com/512/1163/1163661.png" alt="Weather Icon"/>
        <h4>${day}</h4>
        <p>28° / 20°</p>
      </div>`;
  });
}
