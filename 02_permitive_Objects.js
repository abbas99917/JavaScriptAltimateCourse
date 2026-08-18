// permitive datatypes

// (number, string,boolean,undefined,bigint,null symbol)

let a = "abbas"
let b = 22
let c = false
let d = undefined
let e  = BigInt(93849)
let f = Symbol("this is symbol")
let g = null
console.log(a,b,c,d,e,f,g)
console.log(typeof g)

//non permitive datatypes
// objects
// object are key value pair

let student = {
    "name": "ali",
    "age": 45,
    "result": "pass",

}
console.log(student["age"])