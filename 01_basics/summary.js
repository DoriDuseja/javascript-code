//to print a symbol use this
const id=Symbol('123')
const anotherid=Symbol('123')
console.log(id===anotherid);//false \
//big int verify,bdha number h to last m put n
const bignum=122334455657689898867664n
const heroes=["shaktiman","ninja","spiderman"]
let myObj={
    name:"dori",
    age:22,
}
const myFunction=function(){
    console.log("Hello World");
}//object is type
console.log(typeof myFunction);//object
console.log(typeof bignum);//bigint
console.log(typeof myObj);
// +++++++++++++++++++++++++++++++++++++
//Types of memory
//stack memory(Primitive) copy milta h, Heap Memory(Non-Primitive)reference milta h
let emailId="doriduseja@google.com"
let anotherId=emailId
anotherId="chaiaurcode"
console.log(anotherId);
console.log(emailId);
//moving on to heap memory
let userOne={
    email:"dori@google.com",
    upi:"user@ybl"
}//ek heap memory m ja chuka h
let userTwo=userOne
//userone aur usertwo will get reference of heap memory.
userTwo.email="shivi@google.com"
console.log(userOne.email);
console.log(userTwo.email);
//therefore answer will be same for both of them as it is modified.




