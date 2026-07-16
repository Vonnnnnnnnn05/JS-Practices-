let studentName = "Von Esson Vergara";
let entranceExam = 87;
let interviewScore = 82;
let documentsComplete = true;
let tuitionPaid = false;

console.log("========== STUDENT ENROLLMENT ==========");
console.log(`Student: ${studentName}`);
console.log("----------------------------------------");

if (entranceExam < 75) {
    console.log("Status: Admission Denied");
    console.log("Reason: Failed Entrance Exam");
}
else if (interviewScore < 80) {
    console.log("Status: Admission Denied");
    console.log("Reason: Failed Interview");
}
else if (!documentsComplete) {
    console.log("Status: Admission Pending");
    console.log("Reason: Missing Documents");
}
else if (!tuitionPaid) {
    console.log("Status: Admission Approved");
    console.log("Waiting for Tuition Payment");
}
else {
    console.log("Congratulations!");
    console.log("You are officially enrolled.");
}

console.log("========================================");