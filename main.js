// // Q.1
// var username=prompt("Enter your name");
// var userage=prompt("Enter your age");
// console.log("Hello "+ (username)+"! You are "+ (userage)+" years old and you were born around "+ Number((2026-userage)));


// // Q.2
// var amount=prompt("Enter amount");
// console.log(amount+ " EGP = $"+Number(amount/47.22)+" USD, €"+Number(amount/54.35)+" EUR, £"+Number(amount/61.95)+" GBP");


// // Q.3
// var num = prompt("Enter number")
// if (num % 2 == 0) {
//     console.log(num + " is an even number");
// }
// else {
//     console.log(num + " is an odd number");
// }


// // Q.4
// var num = prompt("Enter number between 0-23")
// if (num >= 0 && num <= 11) {
//     console.log("Good Morning");
// }
// else if (num > 11 && num < 18) {
//     console.log("Good Afternoon");
// }
// else if (num >= 18 && num < 24) {
//     console.log("Good Evening");
// }
// else {
//     console.log("wrong input try again");
// }

// Q.5
// var score1=Number(prompt("Enter score 1"))
// var score2=Number(prompt("Enter score 2"))
// var score3=Number(prompt("Enter score 3"))
// var avg=(score1+score2+score3)/3
// if(avg>=50){
//     console.log("Average:"+ avg +", status:pass");   
// }
// else{
//      console.log("Average:"+ avg +", status:fail");  
// }


// Q.6
// var num1 = Number(prompt("Enter 1st number"))
// var num2 = Number(prompt("Enter 2nd number"))
// var operation = prompt("Enter the operation")
// switch (operation) {
//     case "+":
//         console.log(num1 + "+" + num2 + "=" + num1 + num2);
//         break;
//     case "/":
//         if(num2==0){
//             console.log("undefined number");
//         }
//         else{
//             console.log(num1 + "/" + num2 + "=" + num1 / num2);
//         }
//         break;
//     case "*":
//         console.log(num1 + "*" + num2 + "=" + num1 * num2);
//         break;
//     case "/":
//         console.log(num1 + "-" + num2 + "=" + num1 - num2);
//         break;
// }

// Q.7
// var num = prompt("Enter number")
// for (var i = 1; i < 11; i++) {
//     console.log(num + " x " + i + " = " + num*i);
// }


// Q.8
// var result="";
// for(var i=2;i<11;i++){
//     if(i%2==0){
//        result+=i
//     }
// }
// console.log(result);


// Q.9
// var result=1
// for(var i=5;i>0;i--){
//     result *= i
// }
// console.log(result);


// Q.10
// var n=0;
// while(n>=0){
//     if(n*n>50){
//         console.log(n);
//         break;
//     }
//     else{
//         n++;
//     }
// }


// // Q.11
// var num1 = Number(prompt("Enter 1st number"))
// var num2 = Number(prompt("Enter 2nd number"))
// console.log("After swipping: num1="+num2+",num2="+num1);


// Q.12
// var age=Number(prompt("Enter your age"))
// var hasTicket=prompt("do you have a ticket?")
// if(age>=18 || hasTicket==="yes"){
//     console.log("Access granted:true");
// }
// else{
//     console.log("Access granted:false");
// }


// Q.13
// var num1 = Number(prompt("Enter num 1"))
// var num2 = Number(prompt("Enter num 2"))
// var num3 = Number(prompt("Enter num 3"))
// if(num1>=num2 && num1>=num3){
//     console.log("Largest number is "+ num1);
// }
// else if(num2>=num1 && num2>=num3){
//     console.log("Largest number is "+ num2);
// }
// else if(num3>=num2 && num3>=num1){
//     console.log("Largest number is "+ num3);
// }


// Q.14
// var hours = Number(prompt("Enter hours"))
// var rate = Number(prompt("Enter rate"))
// if(hours<=40){
//     console.log("Regular: $"+hours*rate+", Overtime: $0, Total: $"+hours*rate);
// }
// else{
//     console.log("Regular: $"+40*rate+", Overtime: $"+ (hours-40)*1.5*rate +", Total: $"+Number(40*rate+(hours-40)*1.5*rate));
// }


// Q.15
// var weight = Number(prompt("Enter weight"))
// var height = Number(prompt("Enter height"))
// var BMI=weight/(height*height)
// if(BMI<18.5){
//     console.log("BMI: "+ BMI + " Underweight");
// }
// else if(BMI>=18.5 && BMI<25){
//     console.log("BMI: "+ BMI + " Normal Weight");
// }
// else if(BMI>=25 && BMI<30){
//     console.log("BMI: "+ BMI + " Overweight");
// }
// else{
//     console.log("BMI: "+ BMI + " Obses");
// }


// Q.16
// var amount=Number(prompt("Enter amount"))
// if(amount<=100){
//     console.log("Subtotal: $"+ amount +", Tax: $"+ amount*.1 +", Discount: $0, Final: $"+Number(amount+amount*.1));
// }
// else{
//     console.log("Subtotal: $"+ amount +", Tax: $"+ amount*.1 +", Discount: $"+ amount*.05 +", Final: $"+Number(amount+amount*.1-amount*.05));
// }


// Q.17
// var amount = Number(prompt("Enter amount"))
// var currentBalance = Number(prompt("Enter currentBalance"))
// var operation = Number(prompt("Enter operation"))
// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;
//     case 2:
//         if(amount>currentBalance){
//             console.log("there is no enough balance");
//         }
//         else{
//             console.log("Withdrew $"+ amount +". New balance: $"+Number(currentBalance-amount));
//         }
//         break;
//     case 3:
//         console.log("Deposited $"+ amount +". New balance: $" + Number(amount+currentBalance));
// }


// Q.18
// var result = ""
// for (var i = 1; i < 101; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         result += " FizzBuzz"
//     }
//     else if (i % 3 == 0) {
//         result += " Fizz"
//     }
//     else if (i % 5 == 0) {
//         result += " Buzz"
//     }
//     else {
//         result +=" "+  i
//     }
// }
// console.log(result);


// Q.19
// var rows=Number(prompt("Enter number of rows"))
// for(var i=1;i<=rows;i++){
//     var row=""
//     for(var j=0 ;j<i;j++){
//         row += "*"
//     }
//     console.log(row);
// }


// Q.20
// var num=prompt("Enter number")
// var result=0
// for(var i=0;i<num.length;i++){
//     result+=Number(num[i])
// }
// console.log(result);
