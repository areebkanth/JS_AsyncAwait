//Real World Examples

const API_URL = "https://api.github.com/users/akshaymarch7";
async function handlePromise() {
  //HOW FETCH WORKS ?
  //fetch function is a promise when this promise is resolved it gives you a response object
  //and this response object has a body in readable stream and when this promise is resolved it gives you the json value

  //fetch() =>Response.json()=> jsonValue

  const data = await fetch(API_URL);
  const jsonValue = await data.json();
  console.log(jsonValue);
}

handlePromise();

//If you are a JS developer how fetch works
//fetch gives you a promise
//how you handle promise in async await
//you write the keyword await
//what will this fetch return
//fetch returns a response
