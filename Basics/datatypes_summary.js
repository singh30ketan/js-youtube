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



// const heroes=["ironman", "hulk", "captain america"];  //arrays
// //objects
// const user ={name: "ketan",
//     age: 22,
//     email: "singh30ketangmail.com"
// }

// console.log(user.name)

// const myfunciton = function(){console.log("hello world")};  //function

// console.log(typeof heroes); //undefined

///////////////////////////////////////////////stack and heap memory//////////////////////////////////////////
//stack memory (primitve types), heap memory(non -primitive types)

let myname="ketan"; //stored in stack memory
let anothername=myname;
myname="singh"; //changing the value of myname will not affect anothername because primitive types are stored in stack memory
console.log(anothername);
console.log(myname);


let userone ={
    name:"ketan singh",
    email:"singh30ketan@gmail.com"
}

let usertwo=userone;

usertwo.name="anridh randev";

console.log(userone.name);
console.log(usertwo.name);

//this all happens because of a single refrence from heap memory used for non primitive type datatypes
