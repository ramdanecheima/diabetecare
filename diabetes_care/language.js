function changeLanguage(lang) {

    // Save the selected language
    localStorage.setItem("language", lang);


    // Change page direction
    document.documentElement.lang = lang;

    if (lang === "ar") {
        document.documentElement.dir = "rtl";
    } else {
        document.documentElement.dir = "ltr";
    }


    // Translate text
    let elements = document.querySelectorAll("[data-en][data-ar]");

    elements.forEach(function(element) {

        if (lang === "ar") {
            element.textContent = element.getAttribute("data-ar");
        } else {
            element.textContent = element.getAttribute("data-en");
        }

    });


    // Translate input placeholders
    let inputs = document.querySelectorAll("[data-en-placeholder][data-ar-placeholder]");

    inputs.forEach(function(input) {

        if (lang === "ar") {
            input.placeholder = input.getAttribute("data-ar-placeholder");
        } else {
            input.placeholder = input.getAttribute("data-en-placeholder");
        }

    });


    // Change Daily Habits image
    let habitsImage = document.getElementById("habitsImage");

    if (habitsImage) {
        habitsImage.src = (lang === "ar")
            ? "images/habits-arb.jpg"
            : "images/daily-habits.jpg";
    }


    // Change Did You Know image
    let knowImage = document.getElementById("knowImage");

    if (knowImage) {
        knowImage.src = (lang === "ar")
            ? "images/know-arb.jpg"
            : "images/did-u-know.jpg";
    }


    // Change Healthy Choices image
    let choicesImage = document.getElementById("choicesImage");

    if (choicesImage) {
        choicesImage.src = (lang === "ar")
            ? "images/healthy-arb.jpg"
            : "images/healthy-choices.jpg";
    }

}


// Load the saved language
let savedLanguage = localStorage.getItem("language") || "en";

changeLanguage(savedLanguage);