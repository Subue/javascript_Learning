let myDates = new Date()
console.log(myDates);

console.log(" String");
console.log(myDates.toString());

console.log(" DateString");
console.log(myDates.toDateString());

console.log(" ISOString");
console.log(myDates.toISOString());

console.log(" JSONo");
console.log(myDates.toJSON());

console.log(" LocaleDateString");
console.log(myDates.toLocaleDateString());

console.log(" LocaleString");
console.log(myDates.toLocaleString());

console.log(" TimeString");
console.log(myDates.toTimeString());

console.log(typeof myDates);//object 

let myCreatedDate = new Date(2003, 6, 15)
console.log(myCreatedDate.toDateString());

let myCreatedDate1 = new Date(2003, 6, 15, 3, 5)
console.log(myCreatedDate1.toLocaleString());

let myCreatedDate2 = new Date("2023-01-14")
console.log(myCreatedDate2.toLocaleString());

let myCreatedDate3 = new Date("01-14-2023")
console.log(myCreatedDate3.toLocaleString());

let myTimetamp = Date.now()
console.log(myTimetamp);
console.log(myCreatedDate2.getTime());

console.log(Date.now());
console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth());
console.log(`full year is${newDate.getFullYear()}`);

newDate.toLocaleString('default',{
    weekday: "long",
    
})
