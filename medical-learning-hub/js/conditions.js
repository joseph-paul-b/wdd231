// ---------- Import Conditions Data ----------
import { conditionsFile } from "./data.js";

// ---------- Get HTML Elements ----------

const conditionsContainer = document.querySelector("#conditions-container");
const searchInput = document.querySelector("#condition-search");
const categoryFilter = document.querySelector("#category-filter");

const conditionDialog = document.querySelector("#condition-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeDialog = document.querySelector("#close-dialog");

let allConditions = [];


// ---------- Get Saved Conditions ----------

let savedConditions = JSON.parse(localStorage.getItem("savedConditions")) || [];


// ---------- Get Medical Conditions ----------

async function getConditions() {

    try {

        const response = await fetch(conditionsFile);

        allConditions = await response.json();

        displayConditions(allConditions);

    } catch (error) {

        conditionsContainer.innerHTML = "<p>Sorry, we could not load the medical conditions.</p>";

    }

}


// ---------- Display Medical Conditions ----------

function displayConditions(conditions) {

    conditionsContainer.innerHTML = "";

    if (conditions.length === 0) {

        conditionsContainer.innerHTML = "<p>No medical conditions found.</p>";

        return;

    }

    conditions.forEach(function (condition) {
        
        const card = document.createElement("article");

        card.classList.add("condition-card");

        card.innerHTML = `
            <img src="${condition.image}" alt="${condition.name} medical illustration" width="100" height="100" loading="lazy">

            <h3>${condition.name}</h3>

            <p><strong>Category:</strong> ${condition.category}</p>

            <p>${condition.summary}</p>

            <button class="learn-more-button" type="button">
                Learn More
            </button>

            <button class="save-button" type="button">
                ${savedConditions.includes(condition.id) ? "Remove from Favorites" : "Save to Favorites"}
            </button>
        `;

        const learnMoreButton = card.querySelector(".learn-more-button");
        const saveButton = card.querySelector(".save-button");

        learnMoreButton.addEventListener("click", function () {

            showConditionDetails(condition);

        });

        saveButton.addEventListener("click", function () {

            saveCondition(condition.id);

            displayConditions(conditions);

        });

        conditionsContainer.appendChild(card);

    });

}


// ---------- Save Favorite Conditions ----------

function saveCondition(conditionId) {

    if (savedConditions.includes(conditionId)) {

        savedConditions = savedConditions.filter(function (id) {
            return id !== conditionId;
        });

    } else {

        savedConditions.push(conditionId);

    }

    localStorage.setItem("savedConditions", JSON.stringify(savedConditions));

}


// ---------- Show Condition Details ----------

function showConditionDetails(condition) {

    dialogContent.innerHTML = `
        <p><strong>Category:</strong> ${condition.category}</p>

        <p><strong>Summary:</strong> ${condition.summary}</p>

        <p><strong>Common Symptoms:</strong> ${condition.symptoms}</p>

        <p><strong>Causes:</strong> ${condition.causes}</p>
    `;

    conditionDialog.showModal();

}


// ---------- Close Dialog ----------

closeDialog.addEventListener("click", function () {

    conditionDialog.close();

});


// ---------- Filter Medical Conditions ----------

function filterConditions() {

    const searchText = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredConditions = allConditions.filter(function (condition) {

        const matchesSearch = condition.name.toLowerCase().includes(searchText);

        const matchesCategory = selectedCategory === "all" || condition.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayConditions(filteredConditions);

}


// ---------- Search and Category Events ----------

searchInput.addEventListener("input", filterConditions);

categoryFilter.addEventListener("change", filterConditions);


// ---------- Start the Process ----------

getConditions();