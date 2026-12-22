
// function biggestNumber(a, b) {

//     a > b ? console.log(["biggest is :" + a]) : console.log(["biggest is: " + b]);


// }

// biggestNumber(2, 7);



// var course = {
//     name: "java",
//     teacher: "mr. hashemi",
//     level: 1,
//     views: 0,
//     a: function () {
//         return ++course.views;
//     }
// }

// console.log(course.views);
//  course.a();
//  console.log(course.views);


// function Course(name,teacher,level,view,updateviews) {
//     this.name=name;
//     this.teacher=teacher;
//     this.level=level;
//     this.view=view;
//     this.updateviews=function () {
//         return ++this.view;
//     }
// }

// var course1=new Course("mohadese","zahra",1,6);
// console.log(course1);





// const cars=["benz" , "bmw" , "lamari"];
// for (let i = 0; i < cars.length; i++) {
//     console.log("my favorit car is:" + cars[i]);


// }







// const names=["mohadese" , "maryam","zahra","maede"];

// function creat() {

//     for (const item of names) {
//         const node=document.createElement("li");
//         const text=document.createTextNode(item);
//         node.appendChild(text);
//         document.getElementById("ul").appendChild(node);
//     }
// }

// creat();



// -------------------------------------------

const DIV1 = document.getElementById("dv1");
const pelement = document.getElementById("pelement");
const btnremove = document.getElementById("btn_remove");



DIV1.addEventListener('mousemove', RandomNumber);

function RandomNumber() {
    document.getElementById("test").innerHTML = Math.random();
}


btnremove.addEventListener('click',remove);

function remove(){
    DIV1.removeEventListener('mousemove', RandomNumber);
}