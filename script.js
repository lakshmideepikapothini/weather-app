let chartInstance = null;
let thunderInterval = null;

function clearWeatherAnimation() {
    const animContainer = document.getElementById("weatherAnimation");
    if (!animContainer) return;
    // Remove child nodes
    while (animContainer.firstChild) {
        animContainer.removeChild(animContainer.firstChild);
    }

    // Clear thunder interval if running
    if (thunderInterval) {
        clearInterval(thunderInterval);
        thunderInterval = null;
    }
}

function createRainAnimation() {
    clearWeatherAnimation();
    const animContainer = document.getElementById("weatherAnimation");
    if (!animContainer) {
        console.warn('weatherAnimation container not found');
        return;
    }
    for (let i = 0; i < 50; i++) {
        const drop = document.createElement("div");
        drop.className = "rain-drop";
        drop.style.left = Math.random() * 100 + "%";
        drop.style.top = "-10px";
        drop.style.animationDuration = (1 + Math.random() * 1.5) + "s";
        drop.style.animationDelay = Math.random() * 0.5 + "s";
        animContainer.appendChild(drop);
    }
    console.log('Rain animation created: drops=', animContainer.querySelectorAll('.rain-drop').length);
}

function createSnowAnimation() {
    clearWeatherAnimation();
    const animContainer = document.getElementById("weatherAnimation");
    if (!animContainer) {
        console.warn('weatherAnimation container not found');
        return;
    }
    for (let i = 0; i < 30; i++) {
        const flake = document.createElement("div");
        flake.className = "snow-flake";
        flake.style.left = Math.random() * 100 + "%";
        flake.style.top = "-10px";
        flake.style.animationDuration = (5 + Math.random() * 5) + "s";
        flake.style.animationDelay = Math.random() * 2 + "s";
        animContainer.appendChild(flake);
    }
    console.log('Snow animation created: flakes=', animContainer.querySelectorAll('.snow-flake').length);
}

function createCloudAnimation() {
    clearWeatherAnimation();
    const animContainer = document.getElementById("weatherAnimation");
    if (!animContainer) {
        console.warn('weatherAnimation container not found');
        return;
    }

    const leftBands = [6, 30, 54];
    const topBands = [18, 40, 62];

    for (let i = 0; i < 3; i++) {
        const cloud = document.createElement("div");
        cloud.className = "cloud";
        const cloudWidth = 90 + Math.random() * 30;
        cloud.style.width = `${cloudWidth}px`;
        cloud.style.height = `${Math.max(42, cloudWidth * 0.4)}px`;
        cloud.style.top = `${topBands[i] + Math.random() * 8}px`;
        cloud.style.left = `${leftBands[i] + Math.random() * 8}%`;
        cloud.style.animationDuration = (20 + Math.random() * 12) + "s";
        cloud.style.animationDelay = (i * 1.2) + "s";
        animContainer.appendChild(cloud);
    }
    console.log('Cloud animation created: clouds=', animContainer.querySelectorAll('.cloud').length);
}

function createSunAnimation() {
    clearWeatherAnimation();
    const animContainer = document.getElementById("weatherAnimation");
    if (!animContainer) {
        console.warn('weatherAnimation container not found');
        return;
    }
    const sun = document.createElement("div");
    sun.className = "sun-icon";
    sun.innerHTML = `
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
            <circle cx="60" cy="60" r="28" fill="#ffd54f" />
            <g stroke="#ffd54f" stroke-width="10" stroke-linecap="round">
                <line x1="60" y1="4" x2="60" y2="24" />
                <line x1="60" y1="96" x2="60" y2="116" />
                <line x1="4" y1="60" x2="24" y2="60" />
                <line x1="96" y1="60" x2="116" y2="60" />
                <line x1="16" y1="16" x2="30" y2="30" />
                <line x1="90" y1="90" x2="104" y2="104" />
                <line x1="16" y1="104" x2="30" y2="90" />
                <line x1="90" y1="30" x2="104" y2="16" />
            </g>
        </svg>
    `;
    animContainer.appendChild(sun);
    console.log('Sun animation created');
}

function createThunderAnimation() {
    clearWeatherAnimation();
    createRainAnimation();
    const animContainer = document.getElementById("weatherAnimation");
    if (!animContainer) {
        console.warn('weatherAnimation container not found');
        return;
    }
    // Ensure only one thunder interval is active
    if (thunderInterval) clearInterval(thunderInterval);
    thunderInterval = setInterval(() => {
        const lightning = document.createElement("div");
        lightning.className = "lightning";
        animContainer.appendChild(lightning);
        setTimeout(() => lightning.remove(), 100);
    }, 5000);
    console.log('Thunder animation started');
}

function playWeatherAnimation(weatherDescription) {
    const desc = (weatherDescription || '').toLowerCase();
    console.log('playWeatherAnimation:', desc);
    
    if (desc.includes("rain") || desc.includes("drizzle")) {
        createRainAnimation();
    } else if (desc.includes("snow")) {
        createSnowAnimation();
    } else if (desc.includes("thunder") || desc.includes("storm")) {
        createThunderAnimation();
    } else if (desc.includes("cloud") || desc.includes("overcast")) {
        createCloudAnimation();
    } else if (desc.includes("clear") || desc.includes("sunny")) {
        createSunAnimation();
    } else {
        clearWeatherAnimation();
    }
}

// helper to manually test animations from console
window.testAnimations = function() {
    console.log('Testing animations');
    createRainAnimation();
    setTimeout(() => createCloudAnimation(), 2000);
    setTimeout(() => createSunAnimation(), 5000);
    setTimeout(() => createSnowAnimation(), 8000);
};

function getTemperatureEmoji(temp) {
    // Return an inline SVG wrapped in a span so icons render consistently
    if (temp > 35) return '<span class="temp-icon temp-very-hot"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#e74c3c" d="M12 2c-1.2 2.5-4 4-4 7 0 3 2 5 4 7 2-2 4-4 4-7 0-3-2.8-4.5-4-7z"/></svg></span>';
    if (temp > 25) return '<span class="temp-icon temp-hot"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="8" fill="#ff8c42"/></svg></span>';
    if (temp > 15) return '<span class="temp-icon temp-warm"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="5" fill="#ffd54f"/><g stroke="#ffd54f" stroke-width="1.2"><line x1="12" y1="1" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="1" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="23" y2="12"/></g></svg></span>';
    if (temp > 5) return '<span class="temp-icon temp-cool"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="8" fill="#7fb3ff"/></svg></span>';
    if (temp > 0) return '<span class="temp-icon temp-cold"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g stroke="#fff" stroke-width="1.4" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4" y1="4" x2="20" y2="20"/><line x1="20" y1="4" x2="4" y2="20"/></g><circle cx="12" cy="12" r="8" fill="#bfe9ff" opacity="0.9"/></svg></span>';
    return '<span class="temp-icon temp-very-cold"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#a3d6ff" d="M12 2c-2 3-6 4-6 8 0 4 4 6 6 10 2-4 6-6 6-10 0-4-4-5-6-8z"/></svg></span>';
}

async function getWeather() {
    let city = document.getElementById("cityInput").value.trim();
    const userApiKey = document.getElementById("apiKeyInput")?.value.trim();
    const apiKey = userApiKey || "6f1d2ed2482d1566cb69117dae4d42c1";
    const weatherDiv = document.getElementById("weather");
    const forecastDiv = document.getElementById("forecastContainer");

    if (!city) {
        weatherDiv.innerHTML = "<p>Please enter a city name (e.g. London) or optionally city,country (e.g. London,UK).</p>";
        forecastDiv.innerHTML = "";
        clearWeatherAnimation();
        return;
    }

    // Use raw input directly
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    let response;
    try {
        response = await fetch(url);
    } catch (error) {
        weatherDiv.innerHTML = `<p class="error">Network error: ${error.message}</p>`;
        forecastDiv.innerHTML = "";
        clearWeatherAnimation();
        return;
    }

    const data = await response.json();

    if (!response.ok) {
        const message = data?.message || "Unable to fetch weather data.";
        weatherDiv.innerHTML = `<p class="error">Error: ${message}</p>`;
        forecastDiv.innerHTML = "";
        clearWeatherAnimation();
        return;
    }

    if (!data?.main || !data?.weather?.length) {
        weatherDiv.innerHTML = "<p>Weather data is unavailable for that location.</p>";
        forecastDiv.innerHTML = "";
        clearWeatherAnimation();
        return;
    }

    weatherDiv.innerHTML = `
        <h2>${data.name}</h2>
        <p><strong>Temperature:</strong> ${getTemperatureEmoji(data.main.temp)} ${data.main.temp}°C</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Weather:</strong> ${data.weather[0].description}</p>
        <p><strong>Feels Like:</strong> ${data.main.feels_like}°C</p>
    `;

    // Play weather animation based on condition
    playWeatherAnimation(data.weather[0].description);

    // Fetch and display forecast
    try {
        const forecastResponse = await fetch(forecastUrl);
        const forecastData = await forecastResponse.json();

        if (forecastResponse.ok && forecastData?.list?.length > 0) {
            displayForecastChart(forecastData.list);
        }
    } catch (error) {
        console.error("Forecast error:", error);
    }
}

function displayForecastChart(forecastList) {
    // Get next 24 hours (8 entries * 3 hours each)
    const next24Hours = forecastList.slice(0, 8);

    const times = next24Hours.map(item => {
        const date = new Date(item.dt * 1000);
        return date.getHours() + ":00";
    });

    const temps = next24Hours.map(item => item.main.temp);
    const humidity = next24Hours.map(item => item.main.humidity);

    const forecastDiv = document.getElementById("forecastContainer");
    forecastDiv.innerHTML = `
        <div class="forecast-label">24-Hour Forecast</div>
        <canvas id="forecastChart"></canvas>
    `;

    const ctx = document.getElementById("forecastChart").getContext("2d");

    if (chartInstance) {
        chartInstance.destroy();
    }

    chartInstance = new Chart(ctx, {
        type: "line",
        data: {
            labels: times,
            datasets: [
                {
                    label: "Temperature (°C)",
                    data: temps,
                    borderColor: "#e74c3c",
                    backgroundColor: "rgba(231, 76, 60, 0.1)",
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: "#e74c3c",
                    pointBorderColor: "white",
                    pointBorderWidth: 2,
                    yAxisID: "y"
                },
                {
                    label: "Humidity (%)",
                    data: humidity,
                    borderColor: "#3498db",
                    backgroundColor: "rgba(52, 152, 219, 0.1)",
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: "#3498db",
                    pointBorderColor: "white",
                    pointBorderWidth: 2,
                    yAxisID: "y1"
                }
            ]
        },
        options: {
            responsive: true,
            interaction: {
                mode: "index",
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: { size: 12 }
                    }
                }
            },
            scales: {
                y: {
                    type: "linear",
                    display: true,
                    position: "left",
                    title: {
                        display: true,
                        text: "Temperature (°C)",
                        color: "#e74c3c"
                    },
                    ticks: {
                        color: "#e74c3c"
                    }
                },
                y1: {
                    type: "linear",
                    display: true,
                    position: "right",
                    title: {
                        display: true,
                        text: "Humidity (%)",
                        color: "#3498db"
                    },
                    ticks: {
                        color: "#3498db"
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: "Time (24-hour format)"
                    }
                }
            }
        }
    });
}