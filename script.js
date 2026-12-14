// Get all input fields

let inputs = document.querySelectorAll("#bloodSugarTable input");


// Get the buttons

let saveBtn = document.getElementById("saveBtn");

let clearBtn = document.getElementById("clearBtn");

let message = document.getElementById("message");


// Load saved values

let savedValues = JSON.parse(localStorage.getItem("sugarValues")) || [];

inputs.forEach(function(input, index) {

    input.value = savedValues[index] || "";

});


// Save values

saveBtn.addEventListener("click", function() {

    let values = [];

    inputs.forEach(function(input) {

        values.push(input.value);

    });

    localStorage.setItem("sugarValues", JSON.stringify(values));

    message.textContent = "Your values have been saved!";

});

// Clear values

clearBtn.addEventListener("click", function() {

    inputs.forEach(function(input) {

        input.value = "";

    });

    localStorage.removeItem("sugarValues");

    let lang = localStorage.getItem("language") || "en";

    if (lang === "ar") {

        message.textContent = "تم مسح جميع القياسات!";

    } else {

        message.textContent = "Your values have been cleared!";

    }

});
