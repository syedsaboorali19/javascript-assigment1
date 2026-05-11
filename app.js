// Chapter 1 "Alerts"

// Task 1
alert("syed saboor ali \nError! Please enter a valid password.");

// Task 2
alert("syed saboor ali\nWelcome to JS Land...\nHappy Coding!");  

// Task 3
alert("syed saboor ali\nWelcome to JS Land...");
alert("syed saboor ali\nHappy Coding!");

// Task 4
alert("syed saboor ali\nHello... I can run JS through my web browser's console");

// Chapter 2 "Variables for Strings"

// Task 1
var username = "saboor\n";
var age = "19 years old\n";
var course = "Certified Mobile Application Development\n";
alert(username);
alert(age);
alert(course);

// Task 2
 alert("PIZZA\nPIZZ\nPIZ\nPI\nP"); 

// Task 3
var email = "saboor@example.com\n";
alert(email);

// Task 4
var book = "I am Trying to Learn From The Book \nA smarter way to learn JavaScript";
alert(book);

// Task 5
document.writeln("Yah! I can write HTML content through JavaScript");

// task 6  
var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design);

// Chapter 3 "Variables for Numbers"

// Task 1
var age = 19;
alert("I am " + age + " years old");

// Task 2
var visit = 14;
alert("You have visited this site " + visit + " times");

// // Task 3
// var birthYear = 2006;
// document.writeln("My birth year is " + birthYear + "<br>" + "Data type of my declared variable is : "+typeof(birthYear));

// // Task 4
// var visitorName = "saboor";
// var productTitle = "T-shirt";
// var quantity = 5;
// document.writeln(visitorName + " ordered " + quantity + " " + productTitle + "(s) on AJ Clothing store");

// // Chapter 4 "Variable Names: Legal & Illegal"

// // Task 1
// var name, age, course; 

// // Task 2
// // Legal variable names
// // var myName, age2, course_title, $price, _quantity, myName2;

// // Task 3
// // Ilegal variable names
// // var 2name; 
// // var my-name;  
// // var my name;
// // var 9name; 
// // var my name;

// // Task 4
// document.writeln("<h1>Rules for naming JS variables</h1><br><br>");
// document.writeln("Variable names can only contain letters, numbers, $ and _. For example: $my_1stVariable<br>"); 
// document.writeln("Variables must begin with a letter, $ or _. For example: $name, _name or name<br>");
// document.writeln("Variable names are case sensitive<br>");
// document.writeln("Variable names should not be JS keywords");

// // chapter 5 "Math Expressions"

// // Task 1
// var num1 = 3;
// var num2 = 5;
// var sum = num1 + num2;
// document.writeln("The sum of " + num1 + " and " + num2 + " is " + sum);

// // Task 2
// var num1 = 3;
// var num2 = 5;    
// var difference = num1 - num2;
// var product = num1 * num2;
// var quotient = num1 / num2;
// var modulus = num1 % num2;
// document.writeln("The difference of " + num1 + " and " + num2 + " is " + difference + "<br>");
// document.writeln("The product of " + num1 + " and " + num2 + " is " + product + "<br>");
// document.writeln("The quotient of " + num1 + " and " + num2 + " is " + quotient + "<br>");
// document.writeln("The modulus of " + num1 + " and " + num2 + " is " + modulus);

// // Task 3
// var num;
// document.writeln("Value after variable declaration is: " + num + "<br>");    
// num = 5;
// document.writeln("Initial value: " + num + "<br>");    
// num++;
// document.writeln("Value after increment is: " + num + "<br>");    
// num += 7;
// document.writeln("Value after addition is: " + num + "<br>");
// num--;
// document.writeln("Value after decrement is: " + num + "<br>");
// var remainder = num % 3;
// document.writeln("The remainder is: " + remainder);

// // Task 4
// var ticketPrice = 600;
// var totalCost = ticketPrice * 5;
// document.writeln("Total cost to buy 5 tickets to a movie is " + totalCost + " PKR");

// // Task 5
// var num = 4;
// document.writeln("Table of " + num + "<br>");
// for (var i = 1; i <= 10; i++) {
//     document.writeln(num + " x " + i + " = " + (num * i) + "<br>");
// }

// // Task 6
// var celsius = 25;
// var fahrenheit = (celsius * 9/5) + 32;
// document.writeln("The temperature in Fahrenheit is: " + fahrenheit + "°F");
// var fahrenheit = 70;
// var celsius = (fahrenheit - 32) * 5/9;
// document.writeln("The temperature in Celsius is: " + celsius + "°C");

// // Task 7
// var item1Price = 650;
// var item2Price = 100;
// var item1Quantity = 3;
// var item2Quantity = 7;
// var shippingCharges = 100;
// var totalCost = (item1Price * item1Quantity) + (item2Price * item2Quantity) + shippingCharges;
// document.writeln("<h1>Shopping Cart</h1><br><br>");
// document.writeln("Price of item 1 is " + item1Price + " PKR<br>");
// document.writeln("Quantity of item 1 is " + item1Quantity + "<br>");
// document.writeln("Price of item 2 is " + item2Price + " PKR<br>");
// document.writeln("Quantity of item 2 is " + item2Quantity + "<br>");
// document.writeln("Shipping Charges " + shippingCharges + " PKR<br><br>");
// document.writeln("Total cost of your order is " + totalCost + " PKR");

// // Task 8  
// var totalMarks = 980;
// var marksObtained = 804;
// var percentage = (marksObtained / totalMarks) * 100;
// document.writeln("<h1>Marks Sheet</h1><br><br>");
// document.writeln("Total Marks: " + totalMarks + "<br>");
// document.writeln("Marks Obtained: " + marksObtained + "<br>");
// document.writeln("Percentage: " + percentage.toFixed(2) + "%");

// // Task 9
// var usDollar = 10;
// var saudiRiyal = 25;
// var pkrPerDollar = 278.51;
// var pkrPerRiyal = 74.33;
// var totalPkr = (usDollar * pkrPerDollar) + (saudiRiyal * pkrPerRiyal);
// document.writeln("<h1>Currency in PKR</h1><br><br>");
// document.writeln("Total Currency in PKR: " + totalPkr + " PKR");

// // Task 10
// var num = 5;
// var result = ((num + 5) * 10) / 2;
// document.writeln("The result of the expression is: " + result);

// // Task 11 
// var currentYear = new Date().getFullYear();
// var birthYear = 2006;
// var age = currentYear - birthYear;
// document.writeln("<h1>Age Calculator</h1><br><br>");
// document.writeln("Current Year: " + currentYear + "<br>");
// document.writeln("Birth Year: " + birthYear + "<br>");
// document.writeln("Your age is: " + age);

// // Task 12  
// // var radius = 20;
// // var circumference = 2 * Math.PI * radius;
// // var area = Math.PI * Math.pow(radius, 2);
// // document.writeln("<h1>Circle Calculator</h1><br><br>");
// // document.writeln("Radius: " + radius + "<br>");
// // document.writeln("Circumference: " + circumference + "<br>");
// // document.writeln("Area: " + area + "<br>");

// // Task 13
// // var favoriteSnack = "biscuits";
// // var currentAge = 19; 
// // var maxAge = 80;
// // var amountPerDay = 3;
// // var totalSnacks = (maxAge - currentAge) * amountPerDay * 365;
// // document.writeln("<h1>The Lifetime Supply Calculator</h1><br><br>");
// // document.writeln("Favorite Snack: " + favoriteSnack + "<br>");
// // document.writeln("Current Age: " + currentAge + "<br>");
// // document.writeln("Estimated Maximum Age: " + maxAge + "<br>");
// // document.writeln("Amount of snacks per day: " + amountPerDay + "<br>");
// // document.writeln("You will need " + totalSnacks + " " + favoriteSnack + " to last you until the ripe old age of " + maxAge);

