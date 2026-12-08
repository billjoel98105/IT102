/*
    This script is used to demonstrate the use of the Document Object Model (DOM) in JavaScript.
    It allows users to input their first name, last name, and favorite programming language,
    and then displays a greeting message using the input values.
*/

// STEP 1: Find HTML elements using the DOM

const firstNameInput = document.getElementById("firstnameInput");
const lastNameInput = document.getElementById("lastNameInput");
const languageInput = document.getElementById("languageInput");

const displayButton = document.getElementById("displayButton");
const output = document.getElementById("output");


// STEP 2: Listen for a button click

displayButton.addEventListener("click", function() {

    // STEP 3: Get the values from the input boxes

    let firstName = firstNameInput.value.trim();
    let lastName = lastNameInput.value.trim();
    let language = languageInput.value.trim();


    // STEP 4: Put the values into an array

    let fields = [firstName, lastName, language];

    let fieldNames = [
        "first name",
        "last name",
        "favorite programming language"
    ];

    let i = 0;


    // STEP 5: Use a WHILE LOOP to check the fields

    while (i < fields.length) {

        if (fields[i] === "") {

            output.innerText = "Please enter your " + fieldNames[i] + "!";

            return;
        }

        i++;
    }


    // STEP 6: Display the results

    output.innerText =
        "Hello, " + firstName + " " + lastName +
        "! Your favorite programming language is " + language + ".";

});