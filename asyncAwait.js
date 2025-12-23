//Async Await are used to handle promises
//Why do we need Async Await

//How do we hadnle promises before async await
// const p =new Promise((resolve,reject)=>{

//     resolve("Promise got resolved successfully");

// });
// function getData() {

//     p.then((res) =>console.log(res));
// }

// getData();

//Using async await
//await can only be used inside async funtion
//you write await in front of promise and write before promise

// const p = new Promise((resolve, reject) => {
//   resolve("Promise resolved successfully");
// });

// async function handlePromise() {
//   const value = await p;
//   console.log(value);
// }
// handlePromise();

//Difference between handling promise normally
// and using async awasit

const p = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved successfully");
  }, 10000);
});

async function handlePromise() {
  //JS engine was  waiting for promise to resolved
  const value = await p;
  console.log("Namaste JS");
  console.log(value);
}
handlePromise();

// function getData() {
//   //js ENGINE WILL NOT WAIT for promise to be resolved
//   p.then((res) => console.log(res));
//   console.log("Namaste JS");
// }

// getData();

//Its normal behaviour
//but developers thought promise will wait
//and this console will happen only after promise is resolved
