let orderAmount = 4200;
let isMember = true;

let shippingFee = 150;
let grandTotal;


if (orderAmount >= 5000) {
    shippingFee = 0;
}

if (isMember && shippingFee > 0) {
    shippingFee -= 50;
}


grandTotal = orderAmount + shippingFee;


console.log("========== ORDER SUMMARY ==========");
console.log(`Order Amount : ₱${orderAmount}`);
console.log(`Shipping Fee : ₱${shippingFee}`);
console.log(`Grand Total  : ₱${grandTotal}`);
console.log("==================================");