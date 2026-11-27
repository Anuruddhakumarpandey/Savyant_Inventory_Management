// =====================================
// INVENTORY MANAGEMENT SYSTEM
// Common JavaScript Functionality
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. Auto-hide flash messages
    const flashMessages = document.querySelectorAll(
        ".alert, .flash-message, .alert-success, .alert-danger"
    );

    flashMessages.forEach(function (message) {
        setTimeout(function () {
            message.style.transition = "opacity 0.5s ease";
            message.style.opacity = "0";

            setTimeout(function () {
                message.style.display = "none";
            }, 500);

        }, 4000);
    });


    // 2. Delete Confirmation
    const deleteButtons = document.querySelectorAll(
        ".delete-btn, .btn-delete"
    );

    deleteButtons.forEach(function (button) {
        button.addEventListener("click", function (event) {
            const confirmed = confirm(
                "Are you sure you want to delete this record?"
            );

            if (!confirmed) {
                event.preventDefault();
            }
        });
    });


    // 3. Form Validation
    const forms = document.querySelectorAll("form");

    forms.forEach(function (form) {

        form.addEventListener("submit", function (event) {

            const requiredFields = form.querySelectorAll(
                "input[required], select[required], textarea[required]"
            );

            let isValid = true;

            requiredFields.forEach(function (field) {

                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = "red";
                } else {
                    field.style.borderColor = "";
                }

            });

            if (!isValid) {
                event.preventDefault();
                alert("Please fill all required fields.");
            }

        });

    });

});