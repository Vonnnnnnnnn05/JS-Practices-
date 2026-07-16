let customerName = "Von Esson A. Vergara";
let roomType = "Deluxe";
let price;
let nights = 4;

let isMember = true;
let hasCoupon = true;
let wantsBreakfast = true;

// Determine room price
if (roomType == "Standard") {
    price = 1500;
} else if (roomType == "Deluxe") {
    price = 2500;
} else {
    price = 4000;
}

// Declare variables
let subtotal;
let memberDiscount = 0;
let couponDiscount = 0;
let breakfastFee = 0;
let longStayDiscount = 0;

// Calculate subtotal
subtotal = price * nights;

// Member Discount
if (isMember) {
    memberDiscount = subtotal * 0.10;
}

// Coupon Discount
if (hasCoupon) {
    couponDiscount = 500;
}

// Breakfast Fee
if (wantsBreakfast) {
    breakfastFee = nights * 350;
}

// Long Stay Discount
if (nights >= 5) {
    longStayDiscount = subtotal * 0.05;
}