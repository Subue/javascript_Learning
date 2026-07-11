// singleton ==> constructor
//object.create


//literals ==> singleton nahi banata
// object literals

const mySymbol = Symbol("key1")

const Jsuser = {
    name: "Subodh",
    "full name": "Subodh ugile",
    age: 18,
    location: "Pune",
    email: "subodhugle$@gmail.com",
    isLoggedIn: false,
    lastLogindays: ["Monday", "Saturday"],
    [mySymbol]: "mykey1"
}

console.log(Jsuser.email);
console.log(Jsuser["email"]);
console.log(Jsuser["full name"])
console.log(Jsuser[mySymbol]);
console.log(typeof Jsuser[mySymbol]);

Jsuser.name = "Vanshka"
//Object.freeze(Jsuser)
Jsuser.name = "Pagal"
console.log(Jsuser)


Jsuser.greeting = function(){
    console.log("Hello Js User");  
}
console.log(Jsuser.greeting());


Jsuser.greeting1 = function(){
    console.log(`I Love You ,${this.name}`);    
}
console.log(Jsuser.greeting1())