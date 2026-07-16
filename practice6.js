let name = "Von Esson Vergara";
let age = 19;
let accompaniedByAdult = false;

console.log(`Name: ${name}`)
console.log(`Age: ${age}`)

if (age >= 18) {
    console.log("Allowed to Watch")
} else if (age < 18 && age >= 13 && accompaniedByAdult === true) {
    console.log("Allowed only if accompanied by an adult.")
} else {
    console.log("Not allowed to watch ")
}


