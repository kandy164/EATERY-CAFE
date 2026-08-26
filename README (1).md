TONY MAPALO KUMWENDA
2512810281
ICT
# CAFE
# Bean & Bloom Café
## JavaScript Website Assignment

---

# PART A: Relate Each Lesson to the Website

## 1. Where to Write JavaScript

The JavaScript file is connected to the HTML page using:

<script src="js/script.js"></script>

This line is used to connect the external JavaScript file to the HTML page so that the JavaScript code can make the website interactive.

---

## 2. Output Methods

### Output on the webpage

orderMessage.textContent = `Thank you, ${customerName}! Your ${quantity} ${drinkName} order costs K${total}.`;

This displays the customer's order message on the webpage.

### Output in the browser console

console.log(`New order: ${customerName}, total K${total}`);

This displays information about the customer's order in the browser developer console.

---

## 3. Variables

Four variables used when an order is placed are:

1. customerName
   - Stores the customer's name.

2. drink
   - Stores the selected drink from the dropdown list.

3. quantity
   - Stores the number of drinks ordered.

4. price
   - Stores the price of the selected drink.

Another variable used is:

5. total
   - Stores the calculated cost of the order.

---

## 4. Data Types

customerName = String
- Stores text such as "Billy".

quantity = Number
- Stores a numerical value such as 3.

price = Number
- Stores the price of the drink, such as 35.

total = Number
- Stores the calculated order cost.

isValid = Boolean
- Stores either true or false depending on whether the customer's information is valid.

---


# PART B: Practical Website Task

A 10% discount is given when a customer orders 3 or more drinks.

The discount variable is:

let discount = 0;

The condition is:

if (quantity >= 3) {
    discount = total * 0.10;
}

The final total is calculated using:

let finalTotal = total - discount;

The program displays:

- Drink quantity
- Original total
- Discount
- Final total

For example:

If Billy orders 3 Cappuccinos:

Price = K35
Quantity = 3

Original total = K105

Discount = K10.50

Final total = K94.50

The website displays:

Thank you, Tony!
You ordered 3 Cappuccinos.
Original total: K105.00
Discount: K10.50
Final total: K94.50

