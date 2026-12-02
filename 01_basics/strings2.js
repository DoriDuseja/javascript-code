const score=400
const balance= new Number(100)//output=[Number:100]
console.log(balance);
console.log(balance.toString());//converted to string output=100
console.log(balance.toString().length);//converted to string output=100
console.log(balance.toFixed(2));//converted to string output=100

const anothername=123.456
console.log(anothername.toPrecision(3));
const hundreds=1000000
console.log(hundreds.toLocaleString('en-IN'));//indian no system following in applying commas
//++++++++++++++Maths+++++++++++++
console.log(Math);
console.log(Math.abs(-4));
console.log(Math.round(4.6));
console.log(Math.ceil(4.2));//if no greater than 4 even for a point,5 will be output.
console.log(Math.floor(4.6));//floor lowest value leta hai
console.log(Math.min(4,6,7));
console.log(Math.max(4,6,7));
console.log(Math.random());//random value in between 0 and 1
console.log(Math.random()*10+1);//to avoid the value zero in answer
console.log(Math.floor(Math.random()*10+1));//floor rounding off to its lowest value
/////star concept
const min=10
const max=10
console.log(Math.floor(Math.random()*(max-min+1))+min)






