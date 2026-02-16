// f  
// async js coding
// foreach map filter indexof find 

var arr = [1, 2, 3, 4, 5, 6, 7,]
arr.forEach(function (val) {
    console.log(val + "  Hello")
})

let arr = [1, 2, 3, 4, 5, 6]
let ans1 = arr.map(function (val) {
    return val + 2;
})
console.log(ans1);

var arr = [1, 2, 3, 4, 5]
var ans2 = arr.filter(function (val) {
    if (val <= 3) {
        return true;
    }
    else return false;

})
console.log(ans2);

var arr = [1, 2, 3, 4, 5]
var ans3 = arr.find(function (val) {
    if (val === 12) return val;
})
console.log(ans3);

var obj = {
    name: "Rehmat Ullah",
    age: 12,
}
Object.freeze(obj);
obj['name']
obj.name;
obj.age = 24;
console.log(obj);

console.log(obj);

function abc(a, b, c) {

}

function abc() {
    return 'Hello World';
}

var ans = abc();

var blob = fetch('https://jsonplaceholder.typicode.com/todos/1')
var res = await blob.json()
console.log(res);

var blob = fetch('https://jsonplaceholder.typicode.com/todos/1')
blob.then(function (res) {
    return res.json();
}).then(function (data) {
    console.log(data);
})

async function abc() {
    var blob = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    var res = await blob.json()
    console.log(res);
}

abc();