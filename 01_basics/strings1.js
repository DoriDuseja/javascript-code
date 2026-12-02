const name="dori"
const repocount=50
console.log(`Hello my name is ${name} and my repo count is ${repocount}`);
const gameName=new String('dorid')
console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));//checking which character present at 2nd index
console.log(gameName.indexOf('i'));//checking indexof i
const Newstring=gameName.substring(-8,2)//substring doesnt consider neg values, it assumes to start from zero
const anotherString=gameName.slice(-8,2)
console.log(anotherString);
console.log(Newstring);
//to trim space
const stringOne="   doriduseja    "
console.log(stringOne.trim());
const url="https://youtu.be/fozwNnFunlo?si=5jQxqUvgdubPsHS8"
console.log(url.replace('f','-'));//replacing 
console.log(url.includes('sundar'));//replacing 
console.log(gameName.split('-'));//adding spaces,output coming out as an array









