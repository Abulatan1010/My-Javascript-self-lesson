function myFunction() {
    document.getElementById('demo') .innerHTML = 'Run now';

}

// alert('Good evening');

function myCalculate(){
    document.getElementById('demo2') .innerHTML =  5 +  7 ;
}


function cal(){
    document.write (30 + 70);
}

// window.alert(40 - 3);


function vol(){
    console.log(60 + 90);
}

// This are list of instruction to be executed by a computer program.
// statement
// variable are container for storing data values.
// Declaring (Creating) JavaScript Variables
// Creating a variable in JavaScript is called "declaring" a variable.

// You declare a JavaScript variable with the var keyword:


var  a , b ,c ;
a = 10;
b = 20;
c = a + b ;
console.log(c);
var fullname;
firstname = 'Olawole' + " ";
lastname = 'Abulatan';
fullname = firstname + lastname;
function info(){


console.log(fullname);
document.getElementById('demo6') .innerHTML = fullname;
}



var car = ['Volvo', 'Benza', ' Camry'];
console.log(car);

// Function are block of codes designed to perform a specific task

function myFunction() {
    document.getElementById('demo') .innerHTML = 'Run now';

}

// alert('Good evening');

function myCalculate(){
    document.getElementById('demo2') .innerHTML =  5 +  7 ;
}


function cal(){
    document.write (30 + 70);
}

// window.alert(40 - 3);


function vol(){
    console.log(60 + 90);
}


function getdouble() {
    document.getElementById('demo4') .innerHTML = 'Good Morning everyone';
    document.getElementById('demo5') .innerHTML = 'May today be full of blessing for us IJN';
}


// Javascript syntax is the set of rules, how Javascript program are constructed .

let data1 ;
Institution1 = 'Federal polythechnic Ado-Ekiti'+ " ";
Institution2 = 'Yaba college of technology';
data1 = Institution1 + Institution2;


function rem(){
document.getElementById('demo6').innerHTML = data1;
console.log(data1);

}

// JavaScript Operators
// JavaScript uses arithmetic operators ( + - * / ) to compute values:
// JavaScript uses an assignment operator ( = ) to assign values to variables:
// JavaScript Expressions
// An expression is a combination of values, variables, and operators, which computes to a value.

// The computation is called an evaluation.
// JavaScript Operators
// Javascript operator assigned value to opertor and add them together.

var x ,y , z;
x = 400;
y = 700;
z = x * y;


function assign(){
    document.getElementById('demo7') .innerHTML = z;
    // console.log is use to get the data information inside the browser
    console.log(z);
}
var parent
person1 = 'Mr Ejoor Abulatan' + " ";
person2 = 'Mrs Esther Abulatan';
parent = person1 + person2 ;
document.getElementById('demo8') .innerHTML = parent + " " +'Rest in peace';
console.log(parent + " " + 'Beautiful memories together cant be easily forgotten');


function per(){
    document.getElementById('demo8') .innerHTML = parent;
    console.log(parent);
}

// How to use increment and decrement operator

var x = 7
x++;
 x;

console.log(x);
let A = 10;
--A;
let B = A;
console.log(B);



// JavaScript Data Types
// JavaScript variables can hold many data types: numbers, strings, objects and more:
// Booleans can only have two values: true or false.


var x = 10;
var y = 20;
var z = 10;

document.getElementById('demo9') .innerHTML = (x == z) + "<br>" + (x == y);


// Javascript Array are written inside square brackets
// Array items are separated by commas.

// The following code declares (creates) an array called devices, containing three items (devices names):

const devices = ['Iphone', 'Android', 'Samsung'];
console.log(devices[2]);

// Javascript Object
// JavaScript objects are written with curly braces {}.

// Object properties are written as name:value pairs, separated by commas.

var person = {
    firstname:'Olawole',
    lastname:'Abulatan',
    Age:   27

};

console.log(person);

// A JavaScript function is a block of code designed to perform a particular task.
// A JavaScript function is executed when "something" invokes it (calls it).
// This example calls a function which performs a calculation, and returns the result:
// This are typical examples of when a javascript function is invoke in JS
// Function Invocation
// The code inside the function will execute when "something" invokes (calls) the function:

// When an event occurs (when a user clicks a button)
// When it is invoked (called) from JavaScript code
// Automatically (self invoked)

// .
function cal(p1 , p2){
 return p1 - p2 ;
}
document.getElementById('demo10') .innerHTML = cal(100 ,60);



function cal2(r1 , r4, r9){
    return r1 * r4 / r9;


}

console.log(cal2(100, 70, 2))

// This line of codes will multiply , divide and substract by using return of A1 , B2 , C1 , D4
function cals(A1 , B1 , C1, D4){
    return A1 * B1 / C1 - D4;


}
// document.getElementById('demo11') .innerHTML = cals;
let T = cals(200, 30 , 490 , 60);
document.getElementById('demo11') .innerHTML = T ;
console.log(T);

// Call a function to convert from Fahrenheit to Celsius
function toCelsius(f){
    return (5/9) * (f-32);

}
document.getElementById('demo12') .innerHTML = toCelsius(77);


console.log(toCelsius(77));


// function myFunction() {
//   alert("Hello World!");
// }
// myFunction()
// ;


// Javascript Object
// Objects are variables too. But objects can contain many values.

// This an Object literal

var Nigerian = {
    state1: 'Ondo State',
    state2: 'Lagos State',
    state3: 'Abuja'
};
document.getElementById('demo13') .innerHTML = Nigerian.state1 + "<br>" + Nigerian.state2;

// A method is a function stored as a property.

var person = {
    firstname: 'Abulatan',
    Lastname: 'Olawole',
    Age: 27 + " " + 'years old',
    disclipline: 'Front End Engineer',

    fullName: function(){
        return this.Lastname + " " + this.firstname;
    }
};

console.log(person.fullName());
document.getElementById('demo13') .innerHTML = person.fullName();


// HTML events are "things" that happen to HTML elements.

// When JavaScript is used in HTML pages, JavaScript can "react" on these events.

// HTML Events
// An HTML event can be something the browser does, or something a user does.

// Here are some examples of HTML events:

// An HTML web page has finished loading
// An HTML input field was changed
// An HTML button was clicked


// JavaScript strings are used for storing and manipulating text.
// A JavaScript string is zero or more characters written inside quotes.
// This code lines is to get the lenght of this variables that use Alphabet to store data
// The length property returns the length of a string
var Alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
console.log(Alphabet.length);


// This code line is to rcheck the true and false of the data here that have the same value.

var x = 'wole';
y = 'olawole';
z = 'wole';
console.log(x == y, x == z);


// String methods help you to work with strings.

// The indexOf() method returns the position of the first occurrence of a specified text
// The slice() Method
// slice() extracts a part of a string and returns the extracted part in a new string.

let fruits = 'Mango, Apple, Orange';
let xx = fruits.indexOf('Orange' , 14);
let xxa = fruits.slice(13);
console.log(xx);
console.log(xxa);


// The slice() method extract a part of a string
// and returns the extracted parts in a new string



// The substr() Method
// substr() is similar to slice().

// The difference is that the second parameter specifies the length of the extracted part.

// Example



var car = 'Camry,Van , Benz, Lexus';
var Az = car.substr(-10);
console.log(Az);


// A javascript Array can be use to store multiple values in variables
// An array is a special variable, which can hold more than one value at a time.

// If you have a list of items (a list of car names, for example), storing the cars in single variables could look like this:

var foods = ['Rice' ,' Yam ', ' Beans'];
foods[0] = 'Indomie';
foods.length - 1;
var myfood = foods;
console.log(myfood);

// document.getElementById('demo14') .innerHTML = foods;

function arr(){
    document.getElementById('demo14') .innerHTML = y;
}


// The best way to loop through an array is using a standard for loop

// const cars = totalcars , text, i;
// cars = ['Range Rover', 'Benz' , 'Van'];
// totalcars = cars.length;

// A loop repeat a code to work multiples values automatically
let students = ['Kola' , ' Samuel', 'Wole'];
Numb = students.length
for (let i = 0; i < Numb; i++){
console.log('Good morning'+ " " + students[i])
}

var laptop = ['Hp', 'Samsung', 'Apple'];
lasp = laptop.length

for ( var i = 0; i < lasp ; i++ ){
    console.log('I sell laptop' + " " + laptop[i]);
}


let color = ['Red', 'Black', 'Yellow'];
 colls = color.length;

 for (let i = 0; i < colls; i++){
    console.log('My favourite colors are' + " " + color[i]);
    // this.innerHTML = 'My favourite colors' + " " + color[i];
 }



let chair = ['Plastic chair', 'leather chair', 'sofa chair']
let chairs = chair;
numbchairs = chairs.length



for(let i = 0; i < numbchairs; i++){
    console.log('This is what i sell' + " " + chairs[i]);
}



var money1, totalm, text, i;
var money1 = [2000, 5000, 8000];
var totalm = money1.length;
text = '<ul>';
 for(var i = 0; i < totalm; i++){
   text += '<li>' +" This are the monthly payment for this months" + "<br> " + money1[i] + '</li>';
 }

 text += '</ul>';
console.log(text);
document.getElementById('demo15') .innerHTML = text;



var stocks , text, i, stocklength;
 stocks = ['Gold', 'Sliver', 'Diamond', ' Bronze']
 stocklength = stocks.length;

 text = '<ul>';
 for (var i = 0; i < stocklength; i++){
    text += '<li>' + 'This are the available stocks for today :' + " " + stocks[i] +'</li>';

 }

 text += '</u>';
console.log(text);
// document.getElementById('demo16') .innerHTML = text;



var career = [
    'Frontend Engineer',
    'Web Developer',
    'IT Support',
    'Customer Representative']

var olawolecareers = career.length;

for (var i = 0; i < olawolecareers; i++ ){
    console.log("I'm a " + career[i]);

document.getElementById('demo16') .innerHTML = + career[i];

}


var countries,count, text, i;
 countries = ['Nigerian', 'Canada', 'United State'];
 count = countries.length;
 text = '<table>';
 for (var i = 0; i < count ; i++){

    text += '<tr>' + '<th>' + '' + '</th>' + '</tr>' + countries[i];




 }

 text += '</table>';

 console.log(text);
 document.getElementById('demo17') .innerHTML = text;




 var data = ['name :Olawole Samuel Abulatan', 'age: 27 years old', 'degree: HND', 'career: Frontend Engineer']
 mydata = data.length;

 for(var i = 0; i < mydata; i++){
    console.log('personal detail' + " " + data[i]);
    document.getElementById('demo18') .innerHTML = 'personal detail' + " " + data[i];

 }


// Looping Array Elements
// The safest way to loop through an array, is using a for loop:
var payment, record, i , text;
 payment = ['January:$500,000','February:$700,000:', 'March:$800,000', 'April:$700,000', 'May: $800,000','June: $900,000'];
record = payment.length;
text = '<ul>';
for (var i = 0; i < record; i++){
    text += '<li>' + "Wolez ventures limited monthly income for :" + " " + payment[i];

}

text += '</ul>';
document.getElementById('demo19') .innerHTML = text;


console.log(text);

// You can also use the Array.forEach() function:
/* <p>Array.forEach() calls a function for each array element.</p>

<p>Array.forEach() is not supported in Internet Explorer 8 or earlier.</p> */


let clothbrands , texts;
clothbrands = ['Gucci', 'High Fashion', 'Balenciaga'];
texts = '<ul>';

clothbrands.forEach(Brands);
texts += '</ul>';
 document.getElementById('demo19') .innerHTML = texts;

 function Brands(Brandstype){
    texts += '<h2> Global Brands </h2>' + '<li>'+ Brandstype  + '</li>';
    // texts += '<li>'+ Brandstype  + '</li>';

 }

// Foreach
  let Televisiondevices, text2, tvdevices;
   Televisiondevices = ['Lg Tv', 'Samsung Tv', 'Panasonic Tv'];
   tvdevices = Televisiondevices.length;

   text2 = '<ul>';
Televisiondevices.forEach(TvBrands);

text +='</ul>';
console.log(text2);

function TvBrands(values){
text2+= '<li>' + "Available Television to sell:"+  " " + values;
};

/* <p>The push method appends a new element to an array.</p> */


var hotplatype = ['Round hotplate', 'Reactangle hotplate'];

document.getElementById("demo20") .innerHTML = hotplatype;

function arry(){
    hotplatype.push('Triangle hotplate');
    document.getElementById('demo20') .innerHTML = hotplatype;
}




// New element can also be added to an array using the length property:
/* <p>The length property provides an easy way to append new elements to an array without using the push() method.</p> */

const rules = ['Wake early ']
 document.getElementById('demo21') .innerHTML = rules;

 function arr1(){
    rules [rules.length] = ' Pray and Code before the sunrise';
    document.getElementById('demo21') .innerHTML = rules + typeof rules;
 }

   

var moon , text, Flen, i ;
moon = [ 1, 2 ,53];
Flen = moon.length;
Flen [Flen.length] = 7;
text = " ";
for (var i = 0; i < Flen; i++){
    text += 'Count the moon with code life:' + moon[i];
    
console.log(text + typeof moon + "" instanceof Array);


}



// When to Use Arrays. When to use Objects.
// JavaScript does not support associative arrays.
// You should use objects when you want the element names to be strings (text).
// You should use arrays when you want the element names to be numbers.

var cars = ["Volvo", "Jeep", "Mercedes"];
alert(cars.length);
































