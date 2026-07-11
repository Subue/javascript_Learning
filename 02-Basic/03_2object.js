//const tinderUser =new Object()

const tinderUser = {}

tinderUser.id = "123abc"
tinderUser.name = "Subodh"
tinderUser.isLoggedIn = true

console.log(tinderUser);


const regUser = {
    email: "Subodh@gmail.com",
    fullname: {
         userfullname: {
            firstName: "subodh",
            lastName: "Ugile"
         }
    }
}

console.log(regUser.fullname.userfullname.firstName);


const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

//const obj3 = {obj1, obj2} //otp:  { obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'a', '4': 'b' } }
const obj3 = Object.assign(obj1, obj2)  //{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }
const obj4 = Object.assign({}, obj1, obj2) // {} is target take take  value of all obj
const obj5 = {...obj1, ...obj2}

console.log(obj3);
console.log(obj4);
console.log(obj5);


const users = [
    {
    id: 1,
    email: "pagal@gmail.com"
    },
     {
    id: 2,
    email: "pagal2@gmail.com"
    }, {
    id: 3,
    email: "pagal3@gmail.com"
    },

]
console.log(users);
users[1].email


console.log(tinderUser);
console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));

console.log(tinderUser.hasOwnProperty('isLogged'));
