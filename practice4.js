let name = "Von Esson Vergara";
let monthlySalary = 55000;
let yearsOfService = 4;

let taxRate;
let taxValue;
let bonus;
let taxAmount;
let netSalary;

if (monthlySalary < 20000) {
    taxRate = 0;
} else if (monthlySalary >= 20000 && monthlySalary < 40000) {
    taxRate = 0.10;
} else if (monthlySalary >= 40000 && monthlySalary < 70000) {
    taxRate = 0.15;
} else {
    taxRate = 0.20;
}
taxValue = `${taxRate * 100}%`;

if (yearsOfService >= 5) {
    bonus = 2000;
} else {
    bonus = 0;
}

taxAmount = monthlySalary * taxRate;
netSalary = monthlySalary - taxAmount + bonus;

console.log("========== PAYSLIP ==========");
console.log(`Employee Name : ${name}`);
console.log(`Monthly Salary: ₱${monthlySalary}`);
console.log(`Years of Service: ${yearsOfService}`);
console.log(`Tax Rate: ${taxValue}`);
console.log(`Tax Amount: ₱${taxAmount}`);
console.log(`Bonus: ₱${bonus}`);
console.log(`Net Salary: ₱${netSalary}`);
console.log("=============================");