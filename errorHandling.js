//Wherever you have async await in your code wrap
//it inside try catch

//const API_URL = "https://api.github.com/users/akshaymarch7";
const API_URL = "https://invalidaradumurl";
// async function handlePromise(){
// try {

// const  data = await fetch(API_URL);
// const jsonValue =await data.json();
// console.log(jsonValue);
// }
// catch(err) {
//     console.log(err);
// }

// }

// handlePromise();

//If API call succefully execture try will call

//Some people dont want try catch

// handlePromise() is async function and returns promise

async function handlePromise() {
  const data = await fetch(API_URL);
  const jsonValue = await data.json();
  console.log(jsonValue);
}

handlePromise().catch((err) => console.log(err));

//Some people like to use try catch
//some ppl like .catch

//Interview
//What is async await
//Async is a keyword and used with  async functions ,these funs are differnt
//await can only be used in async functions to handle promises and these promises are async
//explain with some examples
//how program works behind
//try to explain promise also
//async await are used to handle promises

//Async await vs Promise.then/.catch

//Async await is syntatical sugar of Promise native methodsd
//only effect is how you write code
//its just a syntac things

//Which is better ?

//Async await is new way of mehtod writing
//Promise chaing you dont have to do here
//easier to read async await whenever possible
//for catching errors use .catch()
