const copy={
    name: "sammar",
    // age:17,
    name2:"bilal",
    name3:"ahmed",
    name4:"emman",
    name5:"abbass"
}

const copy2=JSON.parse(JSON.stringify(copy));
copy2.name="mendhi"
copy2.name2="balal"
copy2.name3="mansoor"
copy2.name4="ali"
copy2.name5="ahmed"
console.log(copy);
console.log(copy2);


let names = ["Ali", "Ahmed", "Sara", "Ayesha", "Usman"];
let newName = "Zain";

let randomIndex = Math.floor(Math.random() * names.length);

for (let i = names.length; i > randomIndex; i--) {
    names[i] = names[i - 1];
}

names[randomIndex] = newName;

console.log("Inserted at index:", randomIndex);
console.log(names);





let arr1=["sammr","tahir","bilal","mansoor","hassan"]
// console.log(arr1);

arr1.unshift("ahmed")
arr1.push("sir")
console.log(arr1);

// math.floor(math.random()* arr1.length)
arr1.shift()
arr1.pop()
console.log(arr1);

console.log(arr1.includes("bilal"));
console.log(arr1.includes("33"));
console.log(arr1.indexOf("mansoor"));
console.log(arr1.length);

for (i=0; i<arr1.length; i++){
    console.log(arr1[i]);
    
}

for (let elem of arr1){
    console.log(elem);
    
}

