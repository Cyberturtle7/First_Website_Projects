import PromptSync from "prompt-sync";
import fetch from "node-fetch";

const prompt = PromptSync();

let name = prompt("Enter your name:")
let email = prompt("Enter your email-adress:")
let password = prompt("Enter your password:")

let array = [name, email, password];
const jsonArray = JSON.stringify(array)


const post = async () => {
    let response = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: jsonArray
    })
    try{
if (response.ok){
    let data = await response.json()
    console.log(JSON.stringify(data, null, 2) + "It worked!")
}else{
    throw new Error('An Error!')
}
    }catch(error){
        console.log(error.message)
    }
}

post()
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")
console.log("Hello")



// let successful = Math.random() > 0.5

// const createPromise = (resolvedValue,rejectedValue, delay) => {
//     return new Promise((resolve,reject) => {
//         	if(successful){
//                 resolve(resolvedValue)
//             } else{
//                 reject(rejectedValue)
//             }
//     },delay)
// }

// const promise1 = createPromise("First Promise resolved!","First Error!",1000)
// const promise2 = createPromise("Second Promise resolved!","Second Error!",2000)
// const promise3 = createPromise("Third Promise resolved!","Third Error!",3000)

// let promises = Promise.all([promise1,promise2, promise3])

// async function handlePromise(){
//     try {
//         output = await promises
//         console.log(output[0],output[1],output[2],)
//     } catch(error){
//         console.log(error)
//     }
// }

// handlePromise();

// // let isTrue = Math.random() > 0.5

// // function createPromise (resolvedValue,rejectedValue,delay) {
// //     return new Promise((resolve,reject)=>{
// //         setTimeout(() => {
// //             if (isTrue){
// //                 resolve(resolvedValue)
// //             } else{
// //                 reject(rejectedValue)
// //             }
// //         },delay)
// //     })
// // }

// // const taskOne = createPromise(1,'error1',1000)
// // const taskTwo = createPromise(2,'error2',2000)
// // const taskThree = createPromise(3,'error3',3000)

// // async function runTasks () {
// //     try{
// //         let firstResolvedPromise = await taskOne;
// //     console.log(firstResolvedPromise)
    
// //     } catch(error){
// //         console.log(error)
// //     }
// //     try{
// //         let secondResolvedPromise = await taskTwo;
// //         console.log(secondResolvedPromise)
// //     }catch(error){
// //         console.log(error)
// //     }
// //     try{
// // let thirdResolvedPromise = await taskThree;
// //     console.log(thirdResolvedPromise)
// //     }catch(error){
// //         console.log(error) 
// //     }
// // }

// // runTasks();


// // let resolved = Math.random() > 0.5

// // const createRandomPromise = (message, errorMessage,delay) => {
// //     return new Promise((resolve, reject) => {
// //     setTimeout(() => {
// //         if(resolved){
// //             resolve(message)
// //         } else{
// //             reject(errorMessage)
// //         }
// //     },delay)
// // })
// // }

// // const promise1 = createRandomPromise("First", "Error1!", 1000);
// // const promise2 = createRandomPromise("Second", "Error2!", 2000);
// // const promise3 = createRandomPromise("Third", "Error3!", 3000);

// // const promises = [promise1,promise2, promise3]

// // Promise.all(promises)
// // .then(results => {console.log(results)})
// // .catch(error => {console.error(error)})


// // let x = 5

// // resolved = Math.random() > 0.4

// // const promise = new Promise((resolve,reject) => {
// //     setTimeout(() => {
// //         if(resolved){
// //             resolve(x)
// //         } else{
// //             reject('It failed!')
// //         }
        
// //     },2000)
// // })
    
// // const addTen = (x) => {
// //     promise1 = new Promise((resolve, reject) => {
// //         setTimeout(() => {
// //             resolve(Number(x += 10))
// //         },2000)
// //     })
// //     return promise1
// // }

// // promise
// // .then(resolvedValue => {
// //     console.log(resolvedValue)
// //     return addTen(resolvedValue);
// // })
// // .catch(failure => {console.log(failure)})
// // .then(resolvedValue => {
// //     console.log(resolvedValue)
// // })