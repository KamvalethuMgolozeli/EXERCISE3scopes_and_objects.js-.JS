let globalCount = 0;

function showLocalScope() {
    let localCount = 10; 
    console.log("Inside showLocalScope -> localCount:", localCount);
    console.log("Inside showLocalScope -> globalCount:", globalCount);
}


function modifyCounts() {
    
    globalCount += 5;

    let localCount = 20;
    console.log("Inside modifyCounts -> modified globalCount:", globalCount);
    console.log("Inside modifyCounts -> localCount:", localCount);
}

function Student(name, age, grade) {
    this.name = name;
    this.age = age;
    this.grade = grade;

    this.introduce = function() {
        console.log(`Hi, my name is ${this.name}, ${this.age} years old, I am in grade ${this.grade}.`);
    };
}

// ✅ TODO: Create several student instances
const student1 = new Student("Kamvalethu", 18, 12);
const student2 = new Student("Kamva", 16, 10);
const student3 = new Student("Lethu", 17, 11);

student1.introduce();
student2.introduce();
student3.introduce();

// ✅ TODO: Create an object literal with nested properties
const school = {
    name: "Noorder Paarl High School",
    address: {
        street: "1 Bloekomlaan Avenue",
        city: "Cape Town",
        zip: "7530"
    },
    departments: {
        science: {
            head: "Dr. Mgolozeli",
            subjects: ["Life Sciences", "Physical Sciences", "Chemistry"]
        },
        arts: {
            head: "Ms. Kroza",
            subjects: ["Dance", "Music", "Drama"]
        }
    },
    printInfo: function() {
        console.log(`${this.name} is located at ${this.address.street}, ${this.address.city}.`);
    }
};

// Example usage:
showLocalScope();
modifyCounts();
school.printInfo();