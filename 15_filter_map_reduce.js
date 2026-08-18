// // // Array map method
// /*when we modified every element from the array and return new array
//  we use map() method.*/

// // let arr = [23,43,56,13]
// // arr.map((item,index)=>{
// //     console.log(item, index)
// // })

// let fruits = ["apple","mango","banana","orange"]

// fruits.map((element)=>{
//     console.log(element.toUpperCase())
// })

// // filter()

// let arr = [23,12,45,32,15,65,1,3,5,2,7]
// let mini = arr.filter((num)=>{
//     return num <10;
// })
// console.log(mini)
// let new1 = arr.filter((num)=>{
//     return num %2===0
// })
// console.log(new1)

// //reduce

// let num1 = [1,2,3,4,5]
// let sum =num1.reduce((item)=>{
//     return item + item
// })
// console.log(sum)



// let arr = [1,2,3,4,5,6]

// arr.map((num)=>{
//     // console.log( num *num) // modify every element from the arrray


// })

// filter 

    let num = [12,34,11,5,6,4,7,8,]
let result = num.filter((item)=>{
    return item>7
})
console.log(result)


let num1 = [1,2,3,4,5,6]
let final = num1.reduce((add , item)=>{   // accumolator and currect value
    return add + item                // starting value 0
})
console.log(final)