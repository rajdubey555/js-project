const promiseone = new Promise(function (resolve, reject) {
    setTimeout(() => {
        console.log("async task complete")
        resolve()
    }, 1000);
})

promiseone.then(function () {
    console.log("async task complete");
})

new Promise(function(resolve,reject){
    setTimeout(() => {
        console.log("hello 2");
        resolve();
    }, 1000);
}).then(function(){
    console.log("hello 2 resolve")
})

const p3 = new Promise(function(resolve, reject){
setTimeout(() => {
    resolve({username: "chai",email: "chai @exm.com"})
}, 1000);
})

p3.then(function(user){
    console.log(user)
})

const p4 = new Promise(function (resolve , reject) {
    setTimeout(() => {
        let error = false;
        if(!error){
            resolve({username: "chai",password: "789456123"})
        }else{
            reject('ERROR : SOMETHING WANT WRONG')
        }
    }, 1000);
})

p4
.then((user) => {
    console.log(user);
    return user.username
})
.then((username) => {
console.log(username)
})
.catch(function (err){
    console.log(err);
})
.finally( () => console.log("it is a final block"))


const p5 = new Promise(function (resolve,reject){
    setTimeout(() => {
        let error = false;
        if(!error){
            resolve({username: "javascript",password: "789456123"})
        }else{
            reject('ERROR : js SOMETHING WANT WRONG')
        }
    }, 1000);
})

async function consumePromiseFive(){
  try{
const response = await p5
   console.log(response)
  } catch(error){
    console.log(error);
  }
}

consumePromiseFive()


// async function getAllUser(){
//    try{
//     const response =await fetch('https://randomuser.me/api/')
//    const data = await response.json()
//    console.log(data)
//    }catch(error){
//     console.log(error);
//   }
// }

// getAllUser()

fetch('https://randomuser.me/api/')
.then((response) => {
return response.json()
})
.then((data) =>{
    console.log(data)
})
.catch((error) =>{
console.log("error")
})