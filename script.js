/* =====================================================
   ANAMUS WEBSITE JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE MENU
===================================================== */

function toggleMenu() {

    const nav = document.querySelector(".navbar nav");

    if (!nav) return;

    if (nav.style.display === "flex") {

        nav.style.display = "none";

    } else {

        nav.style.display = "flex";
        nav.style.position = "absolute";
        nav.style.top = "76px";
        nav.style.left = "0";
        nav.style.right = "0";
        nav.style.padding = "20px";
        nav.style.background = "#f6fbe9";
        nav.style.flexDirection = "column";
        nav.style.borderBottom = "1px solid #dce9d7";

    }
}


/* =====================================================
   DASHBOARD NAVIGATION
===================================================== */

function showDashboard(pageId) {

    // Get all dashboard pages
    const pages = document.querySelectorAll(".dashboard-page");

    // Hide all pages
    pages.forEach(function(page) {

        page.classList.remove("active-page");
        page.style.display = "none";

    });


    // Find selected page
    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) {

        console.error("Page not found:", pageId);
        return;

    }


    // Show selected page
    selectedPage.classList.add("active-page");
    selectedPage.style.display = "block";


    // Update sidebar buttons
    const buttons = document.querySelectorAll(".dashboard-link");

    buttons.forEach(function(button) {

        button.classList.remove("active");

    });


    // Activate clicked button
    buttons.forEach(function(button) {

        const action = button.getAttribute("onclick");

        if (action && action.includes("'" + pageId + "'")) {

            button.classList.add("active");

        }

    });


    // Dashboard title
    const titles = {

        "dashboard-page":
            "Good afternoon, Farmer 👋",

        "crop-page":
            "Crop Guidance 🌾",

        "weather-page":
            "Weather Updates ☁️",

        "organic-page":
            "Organic Farming 🌱",

        "scheme-page":
            "Government Schemes 🏛️",

        "market-page":
            "Market Prices 📈"

    };


    const title =
        document.getElementById("dashboard-title");


    if (title && titles[pageId]) {

        title.innerText = titles[pageId];

    }


    // Scroll to dashboard
    const dashboard =
        document.getElementById("dashboard");

    if (dashboard) {

        dashboard.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }

}


/* =====================================================
   LANGUAGE BUTTON
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    const languageButton =
        document.querySelector(".language-btn");


    if (languageButton) {

        languageButton.addEventListener(
            "click",
            function() {

                if (
                    languageButton.innerText.trim() ===
                    "తెలుగు"
                ) {

                    languageButton.innerText =
                        "English";

                } else {

                    languageButton.innerText =
                        "తెలుగు";

                }

            }
        );

    }

});


/* =====================================================
   SIMPLE SCROLL ANIMATION
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    const cards =
        document.querySelectorAll(
            ".problem-card, .feature-card, .flow-card"
        );


    if (!("IntersectionObserver" in window)) {

        cards.forEach(function(card) {

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        });

        return;

    }


    const observer =
        new IntersectionObserver(
            function(entries) {

                entries.forEach(function(entry) {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";

                        entry.target.style.transform =
                            "translateY(0)";

                    }

                });

            },
            {
                threshold: 0.1
            }
        );


    cards.forEach(function(card) {

        card.style.opacity = "0";

        card.style.transform =
            "translateY(20px)";

        card.style.transition =
            "all .6s ease";

        observer.observe(card);

    });

});


/* =====================================================
   CROP GUIDANCE
===================================================== */

function getCropRecommendations() {

    const season =
        document.getElementById("season");

    const soil =
        document.getElementById("soil");

    const irrigation =
        document.getElementById("irrigation");

    const results =
        document.getElementById("crop-results");


    // Make sure elements exist
    if (!season || !soil || !irrigation || !results) {

        console.error(
            "Crop Guidance elements not found."
        );

        return;

    }


    const selectedSeason =
        season.value;

    const selectedSoil =
        soil.value;

    const selectedIrrigation =
        irrigation.value;


    // Check fields
    if (
        !selectedSeason ||
        !selectedSoil ||
        !selectedIrrigation
    ) {

        results.innerHTML = `

            <div class="empty-result">

                <span>⚠️</span>

                <h3>
                    Please complete all fields
                </h3>

                <p>
                    Select season, soil type and
                    irrigation before getting
                    recommendations.
                </p>

            </div>

        `;

        return;

    }


    let crops = [];


    /* =================================================
       KHARIF
    ================================================= */

    if (selectedSeason === "kharif") {

        if (selectedSoil === "black") {

            crops = [

                [
                    "🌱",
                    "Cotton",
                    "Suitable for black soil"
                ],

                [
                    "🌾",
                    "Soybean",
                    "Good Kharif option"
                ],

                [
                    "🌽",
                    "Maize",
                    "Suitable with adequate water"
                ]

            ];

        }

        else if (selectedSoil === "red") {

            crops = [

                [
                    "🌽",
                    "Maize",
                    "Suitable for red soil"
                ],

                [
                    "🥜",
                    "Groundnut",
                    "Good drought tolerance"
                ],

                [
                    "🌱",
                    "Pigeon Pea",
                    "Suitable Kharif crop"
                ]

            ];

        }

        else {

            crops = [

                [
                    "🌾",
                    "Paddy",
                    "Suitable with good irrigation"
                ],

                [
                    "🌽",
                    "Maize",
                    "Good general option"
                ],

                [
                    "🌱",
                    "Soybean",
                    "Suitable Kharif crop"
                ]

            ];

        }

    }


    /* =================================================
       RABI
    ================================================= */

    else if (selectedSeason === "rabi") {

        if (selectedSoil === "black") {

            crops = [

                [
                    "🌾",
                    "Wheat",
                    "Suitable Rabi crop"
                ],

                [
                    "🌱",
                    "Chickpea",
                    "Good black-soil option"
                ],

                [
                    "🌿",
                    "Safflower",
                    "Suitable for dry conditions"
                ]

            ];

        }

        else {

            crops = [

                [
                    "🌾",
                    "Wheat",
                    "Suitable Rabi crop"
                ],

                [
                    "🌱",
                    "Chickpea",
                    "Good organic option"
                ],

                [
                    "🌿",
                    "Mustard",
                    "Suitable Rabi crop"
                ]

            ];

        }

    }


    /* =================================================
       SUMMER
    ================================================= */

    else {

        if (selectedIrrigation === "high") {

            crops = [

                [
                    "🍉",
                    "Watermelon",
                    "Needs good irrigation"
                ],

                [
                    "🍅",
                    "Tomato",
                    "Suitable with irrigation"
                ],

                [
                    "🌽",
                    "Maize",
                    "Suitable summer crop"
                ]

            ];

        }

        else {

            crops = [

                [
                    "🥜",
                    "Groundnut",
                    "Lower water requirement"
                ],

                [
                    "🌱",
                    "Green Gram",
                    "Short-duration crop"
                ],

                [
                    "🌿",
                    "Cowpea",
                    "Suitable for lower water"
                ]

            ];

        }

    }


    /* =================================================
       DISPLAY RESULTS
    ================================================= */

    results.innerHTML = `

        <div class="crop-results-grid">

            ${crops.map(function(crop) {

                return `

                    <div class="crop-result">

                        <div class="crop-icon">
                            ${crop[0]}
                        </div>

                        <h3>
                            ${crop[1]}
                        </h3>

                        <p>
                            ${crop[2]}
                        </p>

                    </div>

                `;

            }).join("")}

        </div>

    `;

}


/* =====================================================
   START DASHBOARD
===================================================== */

document.addEventListener("DOMContentLoaded", function() {

    const pages =
        document.querySelectorAll(".dashboard-page");


    // Hide all pages first
    pages.forEach(function(page) {

        page.classList.remove("active-page");
        page.style.display = "none";

    });


    // Open main dashboard
    const dashboardPage =
        document.getElementById("dashboard-page");


    if (dashboardPage) {

        dashboardPage.classList.add("active-page");
        dashboardPage.style.display = "block";

    }

});
// LOGIN BUTTON
document.addEventListener("DOMContentLoaded", function () {

    const loginSection = document.getElementById("login");

    if (!loginSection) return;

    const loginButton = loginSection.querySelector("button");

    if (!loginButton) return;

    loginButton.addEventListener("click", function (event) {

        event.preventDefault();

        const inputs = loginSection.querySelectorAll("input");

        const mobile = inputs[0].value.trim();
        const password = inputs[1].value.trim();

        if (mobile === "" || password === "") {
            alert("Please enter mobile number and password.");
            return;
        }

              alert("Login successful!");

const dashboard = document.getElementById("dashboard");

dashboard.style.display = "block";

dashboard.scrollIntoView({
    behavior: "smooth"
});

}); 
});
function showSchemeDetails(schemeName) {
    alert("Government Scheme: " + schemeName);
}
function showSchemeDetails(schemeName) {
    alert("Government Scheme: " + schemeName);
}
function showMarketDetails(crop, mandi, price, trend) {
    alert(
        "Market Details\n\n" +
        "Crop: " + crop + "\n" +
        "Mandi: " + mandi + "\n" +
        "Current Price: " + price + "\n" +
        "Trend: " + trend
    );
}
function showCropGuidance(crop) {

    const guidance = {

        "Potato":
            "Potato Guidance\n\n" +
            "Season: Rabi\n" +
            "Soil: Well-drained loamy soil\n" +
            "Water: Moderate irrigation\n" +
            "Tip: Avoid waterlogging and use healthy seed tubers.",

        "Carrot":
            "Carrot Guidance\n\n" +
            "Season: Rabi\n" +
            "Soil: Loose, well-drained soil\n" +
            "Water: Regular light irrigation\n" +
            "Tip: Remove weeds regularly for better root development.",

        "Cabbage":
            "Cabbage Guidance\n\n" +
            "Season: Rabi\n" +
            "Soil: Fertile, well-drained soil\n" +
            "Water: Regular irrigation\n" +
            "Tip: Monitor leaves regularly for pest attacks.",

        "Cauliflower":
            "Cauliflower Guidance\n\n" +
            "Season: Rabi\n" +
            "Soil: Fertile loamy soil\n" +
            "Water: Regular irrigation\n" +
            "Tip: Maintain consistent soil moisture.",

        "Brinjal":
            "Brinjal Guidance\n\n" +
            "Season: Kharif\n" +
            "Soil: Well-drained fertile soil\n" +
            "Water: Regular irrigation\n" +
            "Tip: Monitor plants for common insect pests.",

        "Cucumber":
            "Cucumber Guidance\n\n" +
            "Season: Summer\n" +
            "Soil: Sandy loam, well-drained soil\n" +
            "Water: Frequent irrigation\n" +
            "Tip: Provide adequate sunlight and avoid waterlogging.",

        "Green Peas":
            "Green Peas Guidance\n\n" +
            "Season: Rabi\n" +
            "Soil: Well-drained loamy soil\n" +
            "Water: Moderate irrigation\n" +
            "Tip: Avoid excessive nitrogen and waterlogging.",

        "Bottle Gourd":
            "Bottle Gourd Guidance\n\n" +
            "Season: Kharif\n" +
            "Soil: Fertile, well-drained soil\n" +
            "Water: Regular irrigation\n" +
            "Tip: Provide support for vines and monitor pests."
    };

    alert(guidance[crop]);
}
// ================= WEATHER DATA =================
const weatherData = {
    temperature: 28,
    condition: "Partly Cloudy",
    today: 28,
    tomorrow: 29,
    sunday: 30,
    monday: 27
};

function updateWeather() {
    const bigTemp = document.querySelector(".big-temp");

    if (bigTemp) {
        bigTemp.textContent = weatherData.temperature + "°C";
    }

    const weatherPage = document.querySelector("#weather-page");

    if (!weatherPage) return;

    const forecast = weatherPage.querySelectorAll(".forecast > div");

    if (forecast.length >= 4) {
        forecast[0].querySelector("strong").textContent =
            weatherData.today + "°";

        forecast[1].querySelector("strong").textContent =
            weatherData.tomorrow + "°";

        forecast[2].querySelector("strong").textContent =
            weatherData.sunday + "°";

        forecast[3].querySelector("strong").textContent =
            weatherData.monday + "°";
    }
}

updateWeather();
// ================= WEATHER UPDATE =================

const weatherInfo = {
    temperature: 28,
    condition: "Partly Cloudy",
    forecast: [
        { day: "Today", temp: 28, icon: "☀️" },
        { day: "Tomorrow", temp: 29, icon: "🌦️" },
        { day: "Sunday", temp: 30, icon: "☀️" },
        { day: "Monday", temp: 27, icon: "☁️" }
    ]
};

function updateWeatherPage() {
    const weatherPage = document.getElementById("weather-page");

    if (!weatherPage) return;

    // Main temperature
    const mainTemp = weatherPage.querySelector(".big-temp");

    if (mainTemp) {
        mainTemp.textContent = weatherInfo.temperature + "°C";
    }

    // Weather condition
    const conditionText = weatherPage.querySelector(".big-temp + p");

    if (conditionText) {
        conditionText.textContent =
            "☀️ " + weatherInfo.condition;
    }

    // Forecast cards
    const forecastCards =
        weatherPage.querySelectorAll(".forecast > div");

    weatherInfo.forecast.forEach((item, index) => {

        if (!forecastCards[index]) return;

        const day = forecastCards[index].querySelector("span");
        const temp = forecastCards[index].querySelector("strong");

        if (day) {
            day.textContent = item.day;
        }

        if (temp) {
            temp.textContent = item.temp + "°";
        }

        // Update icon
        const icon = forecastCards[index].querySelector("strong + *");

        if (icon) {
            icon.textContent = item.icon;
        }
    });
}

updateWeatherPage();