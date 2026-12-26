//conditional statements

let age = 20;


//if stsatement
if (age >= 18) {
    console.log("You are an adult.");
}
if (age < 18) {
    console.log("You are not an adult.");
}

//if-else statement
let mode = "light";
let color;


if(mode == "dark"){
    color = "black";
}
else
{
    color = "white";
}
console.log( color);

//ternary operator

let result = age > 18 ?  "adult" : "not adult";//simpler,compact if-else 
 console.log(result); 

//MDN docs

//practiceQ1
let num = prompt("Enter a number: ");

if(num % 5 == 0){
    console.log("The number is divisible by 5.");

}else{
    console.log("The number is not divisible by 5.");
}

//practiceQ2
let score = 75
let grade;

if(score >= 90 ){
 grade = "A";
}else if(score >= 80 && score < 90){
 grade = "B";
}else if(score >= 70 && score < 80){
 grade = "C";
}else if(score >= 60 && score < 70){
 grade = "D";
}else if(score >=0 && score < 60){
 grade = "F";
}

console.log("Your grade is: " + grade);