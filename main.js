
// function biggestNumber(a, b) {

//     a > b ? console.log(["biggest is :" + a]) : console.log(["biggest is: " + b]);


// }

// biggestNumber(2, 7);



var course = {
    name: "java",
    teacher: "mr. hashemi",
    level: 1,
    views: 0,
    a: function () {
        return ++course.views;
    }
}

console.log(course.views);
 course.a();
 console.log(course.views);

