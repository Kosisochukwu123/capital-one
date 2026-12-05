// console.log("Start")

// setTimeout(() => {
//    console.log("middlle")
// }, 0 )

// console.log("end")

// its about


const getUser = new Promise ((resolve, reject) => {
    const user = null

    if (user){
        resolve(user)
    } else {
        reject ("user not found")
    }
})


getUser.then((result) => console.log(result))
getUser.catch((error) => console.log(error))