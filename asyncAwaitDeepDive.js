// const p = new Promise ((resolve,reject)=>
// {
//     setTimeout( () => {
//     resolve("Promise resolve successfully !!") ;
//     },10000);
// });

// async function handlePromise() {
// console.log("Hello World");

// const val = await p;
// console.log("Namaste JS");
// console.log(val);

// const val2 = await p;
// console.log("Namaste JS");
// console.log(val2);

// }

// handlePromise() ;

//After 10 secons both are printed together

// const p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Promise resolve successfully !!");
//   }, 10000);
// });

// const p2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Promise resolve successfully !!");
//   }, 50000);
// });

// async function handlePromise() {
//   console.log("Hello World");

//   const val = await p1;
//   console.log("Namaste JS");
//   console.log(val);

//   const val2 = await p2;
//   console.log("Namaste JS");
//   console.log(val2);
// }

// handlePromise();

//After 10 seconds all are printed
//This promise was for 5 secons and another one for 10 seconds
//but all are printed together

const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolve successfully !!");
  }, 20000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolve successfully !!");
  }, 40000);
});

async function handlePromise() {
  console.log("Hello World");
  //JS Enginer was waiting for promise to resolve
  const val = await p1;
  console.log("Namaste JS");
  console.log(val);

  const val2 = await p2;
  console.log("Namaste JS 2");
  console.log(val2);
}

handlePromise();

//now after 5 secons it will be printed then after second one
//10 secons second one will be preinted

//call stack is initially is empty
//handlePromise () is called
//it will come inside call stack

// there are two promises  to be resolved
//async promises - p1,p2

//hadnlePromise ()
//call stack

//It will execute and log Hello World to console
//then it will see there is await p1 there
// will this handlePromise stay over there and wait
//for promise to resolve ?
//JS doesnt wait for anyonne
//handlePromise execution will suspend and move out of
//call stack
//it will not the main thread
//function execution suspends for that  time
//and it will wait till p1 is reolved then it will move ahead
//this p1 will be resolved after 5 seconsd
//call stack will be empty
//handle Promise will not executinf where it left
//and it will see if p2 is reolved
//its not resolved and suspend
//once p2 is resolved after 10 secons handlePromise will start
//execute after it left

//EXAMPLE 2 :
// const p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Promise resolve successfully !!");
//   }, 10000);
// });

// const p2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("Promise resolve successfully !!");
//   }, 5000);
// });

// async function handlePromise() {
//   console.log("Hello World");
//   //JS Enginer was waiting for promise to resolve
//   const val = await p1;
//   console.log("Namaste JS");
//   console.log(val);

//   const val2 = await p2;
//   console.log("Namaste JS 2");
//   console.log(val2);
// }

// handlePromise();

//Hello World
//handle Promise see p1 is not resolved
//it will come out of call stack and wait for p1 to resolve
//p1 will resolve after 10 seconds
//JS is a synchronoue language
//p2  was resolved in 5 seconds
//js will wait for p1 to be reoslved then only
//it will go to next
//function execution will suspend
//now after 10 second p1 values will be printed
//and after 10 second move to p2 that was already resolved so it
//will quickly print all

//Program is not waiting
//Call Stack cannot be blocked

//function execution iwll suspend
