
let globalCount = 0;


function demonstrateLocalScope() {
    let localCount = 10;
    console.log("Local Count:", localCount);
    console.log("Global Count:", globalCount);
}


function modifyCounts() {
        globalCount += 1; 
        let localCount = 6; 
    localCount += 2;

    console.log("Modified Global Count:", globalCount);
    console.log("Modified Local Count:", localCount);
}


function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
    this.introduce = function() {
        return "Hello, my name is " + this.name + ". I am "+ this.age + " and I study " + this.course + ".";
    };
}

let student1 = new Student("Alice", 20, "Mathematics");
let student2 = new Student("Bob", 22, "Physics");
let student3 = new Student("Charlie", 19, "Computer Science");
let student4 = new Student("Diana", 21, "Biology");
let student5 = new Student("Ethan", 23, "Chemistry");
let student6 = new Student("Fiona", 20, "Literature");
let student7 = new Student("George", 22, "History");

console.log(student1.introduce());
console.log(student2.introduce());
console.log(student3.introduce()); 
console.log(student4.introduce());
console.log(student5.introduce());
console.log(student6.introduce());
console.log(student7.introduce());

const university = {
    name: "Tech University",
    location: "Cape Town",
    subjects : ["Mathematics", "Physics", "Computer Science", "Biology", "Chemistry", "Literature", "History"],
    principal: {
        name: "Dr. Smith",
        age: 55,
    }
};

console.log("University Name:", university.name);
console.log("Location:", university.location);
console.log("Principal Name:", university.principal.name);
console.log("Principal Age:", university.principal.age);

demonstrateLocalScope();
modifyCounts();
    




