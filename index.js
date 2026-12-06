// Built-in
function lowCase (email) {
    return email.toLowerCase()
}

// Manual
const lower = {
    A: "a",
    B: "b",
    C: "c",
    D: "d",
    E: "e",
    F: "f",
    G: "g",
    H: "h",
    I: "i",
    J: "j",
    K: "k",
    L: "l",
    M: "m",
    N: "n",
    O: "o",
    P: "p",
    Q: "q",
    R: "r",
    S: "s",
    T: "t",
    U: "u",
    V: "v",
    W: "w",
    X: "x",
    Y: "y",
    Z: "z"
}

function lowManual(email) {
    let result = ""

    for (let i = 0; i < email.length; i++) {
        let char = email[i]

        if (lower[char] != undefined) {
            result = result + lower[char]
        } else {
            result = result + char
        }
    }

    return result
}

// then catch
fetch("https://jsonplaceholder.typicode.com/users")
.then(response => response.json())
.then(data => {
    let result = [] 
    data.forEach(element => {
        result.push(lowCase(element.email))
    });
    console.log(result)
})
.catch(err => {console.log(err.message)})

// async await
async function convert() {
    try {
        let data = await fetch("https://jsonplaceholder.typicode.com/users")
        let json = await data.json()
        let result = []

        json.forEach ((element) => {
            result.push(lowManual(element.email))
        })

        console.log(result)
    } catch (error) {
        console.log(error)
    }
}

convert()