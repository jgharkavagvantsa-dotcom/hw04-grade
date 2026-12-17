// grade.js - grade for a score from 0 to 100
function check(score){
let grade;

if (score >= 91) {
    grade = "A";
}else if(score >= 81){
    grade = "B";
}else if(score >= 71){
    grade = "C";
}else if(score >= 61){
    grade = "D";
}else if(score >=51){
    grade = "E";
}else if(score>= 41){
    grade = "FX";
}else {
    grade = "F";
}

const status = score >=51 ? "passed" : "not passed";

let message;
switch(grade) {
    case "A":
        message = "Excellent";
        break;
    case "B":
        message = "Very good";
        break;
    case "C":
        message = "good job";
        break;
    case "D":
        message = "Satisfied";
        break;
    case  "E":
        message = "it is okay";
        break;
    case "FX":
        message = "try again";
        break;
    case "F":
        message = "failed";
        break;
    default:
        message = "Unknown grade";
        break;

}

console.log("Score: " + score + " | Grade: " + grade + " | " + status + " | " + message);
}
check(0);
check(50);
check(51);
check(91);
check(100);