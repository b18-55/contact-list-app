// ============================================
// app.js — Contact List Manager
// Functions: displayContacts, addContact,
//            removeContact, validateForm
//
// Data is stored in the contacts array in memory.
// The table is rebuilt from scratch on every
// add or remove action to stay in sync with the data.
// ============================================


// ---- Initial Contact Data ----
// Three sample contacts stored as an array of objects.
// Each object represents one contact with three properties:
// name, email, and phoneNumber.
// New contacts added by the user are pushed onto this array.
let contacts = [
    { name: "Alice Johnson",  email: "alice.johnson@email.com",  phoneNumber: "+264 81 234 5678" },
    { name: "Bob Nakamura",   email: "bob.nakamura@email.com",   phoneNumber: "+264 85 987 6543" },
    { name: "Carol Diallo",   email: "carol.diallo@email.com",   phoneNumber: "+264 61 345 6789" }
];


// ---- DISPLAY FUNCTION ----
// Reads the contacts array and rebuilds the HTML table from scratch.
// Called on page load and after every add or remove action.
// If the array is empty, the table is hidden and a message is shown instead.
function displayContacts() {
    const tbody    = document.getElementById("contactTableBody");
    const emptyMsg = document.getElementById("emptyMsg");
    const table    = document.getElementById("contactTable");

    tbody.innerHTML = ""; // clear all existing rows before rebuilding

    // If no contacts exist, hide the table and show the empty message
    if (contacts.length === 0) {
        table.style.display   = "none";
        emptyMsg.style.display = "block";
        return; // exit early — no rows to build
    }

    // Contacts exist — show the table and hide the empty message
    table.style.display    = "table";
    emptyMsg.style.display = "none";

    // Loop through each contact object and create a table row
    contacts.forEach(contact => {
        const row = document.createElement("tr");

        // Populate the row with three cells: name, email, phone
        row.innerHTML = `
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phoneNumber}</td>
        `;

        tbody.appendChild(row); // add the row to the table body
    });
}


// ---- VALIDATION FUNCTION ----
// Checks all three input fields before a contact is added.
// Clears any previous error messages first, then checks each field.
// Returns true only if all three checks pass.
// All error messages can appear simultaneously if multiple fields are empty.
function validateForm(name, email, phone) {
    let isValid = true;

    // Clear all previous error messages before re-checking
    document.getElementById("nameError").textContent  = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("phoneError").textContent = "";

    // Check 1: Name must not be empty
    if (name.trim() === "") {
        document.getElementById("nameError").textContent = "Name is required.";
        isValid = false;
    }

    // Check 2: Email must not be empty and must match the correct format.
    // Regex breakdown: one or more non-whitespace/@ chars, then @,
    // then one or more non-whitespace/@ chars, then a dot,
    // then one or more non-whitespace/@ chars (e.g. user@example.com)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.trim() === "") {
        document.getElementById("emailError").textContent = "Email is required.";
        isValid = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById("emailError").textContent = "Please enter a valid email (e.g. user@example.com).";
        isValid = false;
    }

    // Check 3: Phone number must not be empty
    if (phone.trim() === "") {
        document.getElementById("phoneError").textContent = "Phone number is required.";
        isValid = false;
    }

    return isValid; // true if all checks passed, false if any failed
}


// ---- ADD CONTACT FUNCTION ----
// Reads the three form input values, runs validation,
// and only proceeds if all three checks pass.
// Creates a new contact object and pushes it onto the contacts array.
// Clears the form fields after a successful add, then refreshes the table.
function addContact() {
    const name  = document.getElementById("nameInput").value;
    const email = document.getElementById("emailInput").value;
    const phone = document.getElementById("phoneInput").value;

    // Stop here if validation fails — error messages are shown by validateForm()
    if (!validateForm(name, email, phone)) return;

    // Build the new contact object from the trimmed input values
    contacts.push({
        name:        name.trim(),
        email:       email.trim(),
        phoneNumber: phone.trim()
    });

    // Clear all three input fields after successful submission
    document.getElementById("nameInput").value  = "";
    document.getElementById("emailInput").value = "";
    document.getElementById("phoneInput").value = "";

    displayContacts(); // rebuild the table to show the new contact
}


// ---- REMOVE CONTACT FUNCTION ----
// Reads the name entered in the remove input field.
// Uses Array.filter() to create a new array without the matched contact.
// Matching is case-insensitive using .toLowerCase() on both strings.
// Shows a green success message if removed, red error if not found.
// Refreshes the table either way.
function removeContact() {
    const removeName = document.getElementById("removeInput").value.trim();
    const msg        = document.getElementById("removeMsg");

    // If the remove input is empty, show an error and stop
    if (removeName === "") {
        msg.textContent = "Please enter a name.";
        msg.className   = "remove-msg error";
        return;
    }

    const originalLength = contacts.length;

    // Filter out the contact whose name matches the input (case-insensitive)
    contacts = contacts.filter(
        c => c.name.toLowerCase() !== removeName.toLowerCase()
    );

    if (contacts.length < originalLength) {
        // Array got shorter — a match was found and removed
        msg.textContent = `"${removeName}" removed.`;
        msg.className   = "remove-msg success";
        document.getElementById("removeInput").value = ""; // clear the input
    } else {
        // Array length unchanged — no match was found
        msg.textContent = `No contact named "${removeName}" found.`;
        msg.className   = "remove-msg error";
    }

    displayContacts(); // rebuild the table to reflect the removal
}


// ---- INITIALISE ----
// Run displayContacts() immediately when the page loads
// so the three sample contacts appear in the table straight away.
displayContacts();