// Get the button
const orderButton =
    document.getElementById("orderButton");

// Get the message area
const orderMessage =
    document.getElementById("orderMessage");


// Add click event to the button
orderButton.addEventListener("click", function () {

    // Get customer's name
    const customerName =
        document
            .getElementById("customerName")
            .value
            .trim();


    // Get selected drink
    const drink =
        document.getElementById("drink");


    // Get quantity
    const quantity =
        Number(
            document
                .getElementById("quantity")
                .value
        );


    // Get price
    const price =
        Number(drink.value);


    // Calculate subtotal
    const subtotal =
        price * quantity;


    // Calculate 10% discount
    const discount =
        subtotal * 0.10;


    // ===== NEW VARIABLE =====
    // Tax rate applied to orders (16% VAT)
    const TAX_RATE = 0.16;


    // ===== NEW CALCULATION =====
    // Price after the discount has been taken off,
    // this is the amount tax gets calculated on
    const discountedSubtotal =
        subtotal - discount;


    // ===== NEW CALCULATION =====
    // Tax amount owed, based on the discounted subtotal
    const tax =
        discountedSubtotal * TAX_RATE;


    // Calculate final total
    // UPDATED: total now includes tax on top of the
    // discounted subtotal, instead of just subtracting
    // the discount from the subtotal
    const total =
        discountedSubtotal + tax;


    // Check if information is valid
    const isValid =
        customerName !== "" &&
        quantity >= 1 &&
        quantity <= 10;


    if (isValid) {

        // Get drink name
        const drinkName =
            drink
                .options[drink.selectedIndex]
                .text
                .split(" — ")[0];


        // Display order result
        // UPDATED: added a line showing the new tax amount
        // between the discount line and the final total
        orderMessage.innerHTML =
            "Thank you, " +
            customerName +
            "!<br>" +

            "You ordered " +
            quantity +
            " " +
            drinkName +
            ".<br>" +

            "Subtotal: K" +
            subtotal.toFixed(2) +
            "<br>" +

            "10% Discount: K" +
            discount.toFixed(2) +
            "<br>" +

            // ===== NEW LINE =====
            // Shows the 16% VAT amount to the customer
            "16% VAT: K" +
            tax.toFixed(2) +
            "<br>" +

            "<strong>Total to Pay: K" +
            total.toFixed(2) +
            "</strong>";


        // Display information in console
        console.log(
            "New order: " +
            customerName +
            ", Total: K" +
            total.toFixed(2)
        );

    }

    else {

        // Error message
        orderMessage.textContent =
            "Please enter your name and choose a quantity between 1 and 10.";

    }

});
