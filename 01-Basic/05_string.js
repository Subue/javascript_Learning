const name =  "Subodh"
const repoCount = 50


console.log(name + repoCount + "Hey");

console.log(`Hello my name is ${name} and myrepo count is ${repoCount}`);


const gameName = new String ("Subodh")
console.log(gameName[0]);
console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2) );
console.log(gameName.indexOf('d'));

const newString = gameName.substring(0,4)
console.log(newString);


const anotherString = gameName.slice(-1)
console.log(anotherString);


const newStringOne = "    subodh    "
console.log(newStringOne);
console.log(newStringOne.trim());


const url = "https://subodh.com/subodh%20ugile"
console.log(url.replace('%20','_'))
console.log(url.includes('subodh'));

console.log(gameName.split('o'));
