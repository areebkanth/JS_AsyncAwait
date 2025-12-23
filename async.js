/**Whats is async  */

//async is a keyword used before a function to create a asynbc function
//getData will always return promise from this
/*
async function getData() {
  return "Namaste";
}

const dataPromise = getData();
dataPromise.then((response) => console.log(response));

*/

//async is a keyword to create a async function
//it always return a promise in case  if it doesnt return a  promise
//it wrap the value inside the promise and return the promise

//What if promise was returned already

const p = new Promise((resolve, reject) => {
  resolve("Promise resolved successfully");
});

async function getData() {
  return p;
}

const dataPromise = getData();
dataPromise.then((response) => console.log(response));
// we can also do
//p.then((response) => console.log(response));
