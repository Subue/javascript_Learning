const accountId = 123456789
let accountEmail = "subodhugile4@gmail.com"
var accountPassword = "123456789"
accountCity = "Pune"
let accountState

//accountId = 2  // not allowed because accountId is a constant

accountEmail = "xyz@mail.com"
accountPassword = "987654321"
accountCity = "Mumbai"

console.log(accountId);

console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);

/*
Prefer not to use var because it is function scoped and can lead to unexpected behavior. 
Use let and const instead for block scoping.
*/