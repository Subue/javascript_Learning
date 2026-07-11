const marval_heros = [ "thor", "ironman", "spiderman"]
const dc = ["supreman", "flas", "batman"]

//marval_heros.push(dc)

//console.log(marval_heros)
//console.log(marval_heros[3][0])

const allHeros = marval_heros.concat(dc)
console.log(allHeros)

const all_new_heros = [...marval_heros, ...dc]
console.log(allHeros);


const another_arr = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]
const rael_another_array = another_arr.flat(Infinity) 
console.log(rael_another_array);

console.log(Array.isArray("Subodh"));
console.log(Array.from("Subodh"));
console.log(Array.from({name: "subodh"})); // IMP

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3));

