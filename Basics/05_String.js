//these days use backticks `${variable name} `


let name="ketan"
let age=23;

// console.log(`My name is ${name} singh and my age is ${age}`);


//we can initialize a string by two methods

//1. 
let name1="ketan singh"; //this is simple string object which does not have functions to work upon;
//2.
let name2=new String("aman singh");
//now this name2 has mnay inbuild string functions to work upon.
// console.log(name2.toUpperCase());
// console.log(name1);

const newstring=name1.substring(0,4) ///last index not included
// console.log(newstring);

const anothername=name1.slice(-6,-3)//we can give negative values in this function, it always print in right direction
// console.log(anothername);


const trimname="    ketan         ";//trim removes starting and ending spaces.
// console.log(trimname.trimEnd());
// console.log(trimname.trim());

//replace method

const url="https://www.google%20.com";
// console.log(url.replace('%20','-'));


//split method
const secondname="my name is ketan singh i'm from varanasi";

// console.log(secondname.split(' ',3));


//there are many more string functions which we can use learn about them







