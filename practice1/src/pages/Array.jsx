import React from 'react'

const Array = () => {

  let fruits = ["apple", "mango", "pineapple","banana"]
//   fruits.push("guava"); add element on the end of the array
//   fruits.unshift("guava"); add element on the begginning  of an array
//   fruits.shift() remove the first element of the array
//   fruits.pop() remove last element of array
// fruits.splice(2,1, "orange") to add and replace 
// console.log(fruits.includes("orange"))
// console.log(fruits.slice(1)) to get start with array element 1
// console.log(fruits.slice(0,2)) to get element array 0 to 2

// "concat" to join 2 or more element of an array 

// let index = fruits.indexOf('mango') to locate fine the name place what element it is  1 or Etcc.
 // let index = fruits.lastIndexOf('mango') to locate fine the name place what element it is  1 or Etcc.
//  let flat = number.flat(1or2) (or how many array inside of an array you what to show on)
 

// let posts = [{tittle: 'post 1', author: 'mark'},
//      {tittle: 'post 2', author: 'mark'},
//     {tittle: 'post 3', author: 'glen'}]

// let danPost = posts.filter((p) => p.author === 'mark')
// console.log(danPost)          ...... to show mark post ........


// fruits.forEach((n) => {  .
 //                            . place element 1 by1 not in 1line
//  console.log(n)          .


// })

// .some  .every   use for ..return  .true or false 

//  fruits.sort()   ---- to sort
// let num = [2,4,5,7,1,8,9]
//  num.sort()

// console.log(num)


const handleClick = (name) =>{

  console.log(`${name}`)
}

console.log(fruits)

  return (
    <div className=' pt-[20vh]'>
      <h2>Fruits List</h2>

    {fruits.join(", ")}


    <button onClick={() =>handleClick('')
    } className=' bg-amber-200'> Click Me</button>
    </div>
  )
}

export default Array




