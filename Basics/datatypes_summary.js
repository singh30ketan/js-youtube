//on the basis of where the data is stored and how we can access it, data types are classified into two categories: 
// Primitives and Non-Primitives

// Primitives:
// 7 main categories of primitive data types in JavaScript are:
// Number, String, Boolean, null, undefined, Symbol, BigInt


//Reference types or Non-Primitives:
//array
//objects
//functions

// javascript is a loosely typed or a dynamic language, which means you don’t have to declare a variable’s data type.
//  The data type will be determined automatically during program execution.


// const id=Symbol('123');
// const anotherid=Symbol('123');

// console.log(id==anotherid); //false



const heroes=["ironman", "hulk", "captain america"];  //arrays
//objects
const user ={name: "ketan",
    age: 22,
    email: "singh30ketangmail.com"
}

console.log(user.name)

const myfunciton = function(){console.log("hello world")};  //function

console.log(typeof heroes); //undefined
