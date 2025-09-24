$(document).ready(() => {
    onPageLoad();
});

// Fetches the selected value from a radio button group
const getRadioValue = (groupName) => {
    const radios = document.getElementsByName(groupName);
    for (const radio of radios) {
        if (radio.checked) {
            return parseInt(radio.value);
        }
    }
    return null;
};

// Main function to handle the price estimation request
const onClickedEstimatePrice = async () => {
    console.log("Estimate price button clicked");

    const sqft = parseFloat(document.getElementById("uiSqft").value);
    const bhk = getRadioValue("uiBHK");
    const bathrooms = getRadioValue("uiBathrooms");
    const location = document.getElementById("uiLocations").value;
    const estPriceDisplay = document.getElementById("priceValue");

    // Clear previous result
    estPriceDisplay.textContent = "";

    // Basic validation
    if (!sqft || !bhk || !bathrooms || !location) {
        estPriceDisplay.textContent = "Please fill out all fields.";
        return;
    }

    try {
        const url = "http://127.0.0.1:5000/predict_home_price";
        const response = await $.post(url, {
            total_sqft: sqft,
            bhk: bhk,
            bath: bathrooms,
            location: location
        });

        if (response && response.estimated_price !== undefined) {
            const price = parseFloat(response.estimated_price).toFixed(2);
            estPriceDisplay.textContent = `${price} Lakh`;
            console.log("Price estimated successfully.");
        } else {
            estPriceDisplay.textContent = "Error estimating price.";
            console.error("Invalid response format:", response);
        }
    } catch (error) {
        estPriceDisplay.textContent = "Error connecting to the server.";
        console.error("AJAX Error:", error);
    }
};

// Populates the location dropdown on page load
const onPageLoad = async () => {
    console.log("Document loaded, fetching locations...");
    try {
        const url = "http://127.0.0.1:5000/get_location_names";
        
        // This line was missing! It makes the AJAX call and waits for the response.
        const response = await $.get(url);

        if (response && response.locations) {
            const locations = response.locations;
            const uiLocations = document.getElementById("uiLocations");
            $(uiLocations).empty();

            locations.forEach(location => {
                const opt = new Option(location);
                $(uiLocations).append(opt);
            });
            console.log("Locations populated successfully.");
        } else {
            console.error("Invalid response for locations:", response);
        }
    } catch (error) {
        console.error("Error fetching locations:", error);
    }
};

// Expose the function to the global scope so HTML can call it
window.onClickedEstimatePrice = onClickedEstimatePrice;
