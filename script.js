function myFunction() {
    let element = document.body;
    element.classList.toggle("dark-mode");
}

function validateForm() {
    let name = document.getElementById("fname").value;
    let address = document.getElementById("address").value;
    let contact = document.getElementById("contact").value;
    let gender = document.getElementById("gender").checked;
    let errormessage = document.getElementById('errorMessage');

    let submit = document.getElementsByTagName("button")

    errormessage.innerHTML = "";
    document.getElementById('errorMessage').style.color = "red"

    if (name.length <= 5) {
        errormessage.innerHTML = "Name must be more than five characters long.";
        return false;
    }

    if (subject.length <= 1) {
        errormessage.innerHTML = "please write your ";
        return false;
    }

    if (!email.includes('.') || !email.includes('@')) {
        errormessage.innerHTML = "please enter a valid email address e.g example@gmail.com";
        return false;
    }

    if (number.length != 11) {
        errormessage.innerHTML = "please enter a valid phone number ";
        return false;
    }

    if (name.lengh) {

    }
}



//form validation//

document.getElementById("regForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let fields = [
        "firstName", "middleName", "lastName", "homeAddress",
        "stateOrigin", "lga", "dob", "contactAddress", "gender",
        "email", "classApplying", "parentName", "parentAddress",
        "parentOccupation", "officeAddress", "parentContact"
    ];

    let valid = true;
    let successMsg = document.getElementById("successMsg");

    // Reset previous errors
    document.querySelectorAll(".error-message").forEach(el => el.textContent = "");
    document.querySelectorAll("input, select").forEach(el => el.classList.remove("error"));
    successMsg.textContent = "";

    // Email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    fields.forEach(field => {
        let input = document.getElementById(field);

        if (input.value.trim() === "") {
            showError(input, "Fill out the space provided");
            valid = false;
        }
    });

    // Additional validations
    let email = document.getElementById("email");
    if (email.value && !emailPattern.test(email.value)) {
        showError(email, "Enter a valid email");
        valid = false;
    }

    let contact = document.getElementById("parentContact");
    if (contact.value && isNaN(contact.value)) {
        showError(contact, "Enter a valid phone number");
        valid = false;
    }

    if (valid) {
        successMsg.textContent = "Form submitted successfully!";
        document.getElementById("regForm").reset();
    }
});

function showError(input, message) {
    input.classList.add("error");
    input.nextElementSibling.textContent = message;
}
