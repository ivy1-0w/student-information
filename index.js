class Student {
    constructor(studentId, name, course) {
        this.studentId = studentId;
        this.name = name;
        this.course = course;
        this.subjects = [];
    }

    displayInfo() {
        console.log("Student ID: " + this.studentId);
        console.log("Name: " + this.name);
        console.log("Course: " + this.course);
        console.log(
            "Subjects: " +
            (this.subjects.length > 0
                ? this.subjects.join(", ")
                : "No subjects")
        );
    }

    introduce() {
        console.log("Hello! I am a student.");
    }
}

class RegularStudent extends Student {
    constructor(studentId, name, course, section) {
        super(studentId, name, course);
        this.section = section;
    }

    displayInfo() {
        console.log("Regular Student");
        super.displayInfo();
        console.log("Section: " + this.section);
    }

    introduce() {
        console.log(
            "Hello! I am " +
            this.name +
            ". I am a Regular Student."
        );
    }

    printStudentAndSection() {
        console.log(
            "Student Name: " +
            this.name +
            " | Section: " +
            this.section
        );
    }
}

class IrregularStudent extends Student {
    constructor(studentId, name, course, reason) {
        super(studentId, name, course);
        this.reason = reason;
    }

    displayInfo() {
        console.log("Irregular Student");
        super.displayInfo();
        console.log("Reason: " + this.reason);
    }

    introduce() {
        console.log(
            "Hello! I am " +
            this.name +
            ". I am an Irregular Student."
        );
    }

    printStudentAndSection() {
        console.log(
            "Student Name: " +
            this.name +
            " | Section: Not Applicable"
        );
    }
}

class HonorsStudent extends Student {
    constructor(studentId, name, course, gwa, award, section) {
        super(studentId, name, course);
        this.gwa = gwa;
        this.award = award;
        this.section = section;
    }

    displayInfo() {
        console.log("Honors Student");
        super.displayInfo();
        console.log("GWA: " + this.gwa);
        console.log("Award: " + this.award);
        console.log("Section: " + this.section);
    }

    introduce() {
        console.log(
            "Hello! I am " +
            this.name +
            ". I am an Honors Student."
        );
    }

    printStudentAndSection() {
        console.log(
            "Student Name: " +
            this.name +
            " | Section: " +
            this.section
        );
    }
}

let student1 = new RegularStudent(
    "2026001",
    "Juan Dela Cruz",
    "BS Information Technology",
    "BSIT-2A"
);

let student2 = new IrregularStudent(
    "2026002",
    "Maria Santos",
    "BS Information Technology",
    "Failed prerequisite subject"
);

let student3 = new HonorsStudent(
    "2026003",
    "Pedro Reyes",
    "BS Information Technology",
    "1.25",
    "Dean's Lister",
    "BSIT-3A"
);

student1.subjects = [
    "Integrative Programming",
    "Database Management",
    "Web Development"
];

student2.subjects = [
    "Database Management",
    "Networking"
];

student3.subjects = [
    "Integrative Programming",
    "Advanced Mobile Programming",
    "Human Computer Interaction"
];

console.log("DOT NOTATION");
console.log(student1.name);
console.log(student1.course);

console.log("BRACKET NOTATION");
console.log(student1["name"]);
console.log(student1["course"]);

student1.contactNumber = "09123456789";

console.log("NEW PROPERTY");
console.log(student1.contactNumber);

student1.course = "BSIT";

console.log("UPDATED PROPERTY");
console.log(student1.course);

student2.contactNumber = "09987654321";

console.log("BEFORE DELETE");
console.log(student2.contactNumber);

delete student2.contactNumber;

console.log("AFTER DELETE");
console.log(student2.contactNumber);

console.log("METHOD");
student1.printStudentAndSection();

const {
    name,
    course,
    studentId
} = student1;

console.log("DESTRUCTURING");
console.log(name);
console.log(course);
console.log(studentId);

const {
    name: studentName,
    course: studentCourse,
    studentId: idNumber
} = student1;

console.log("RENAMED DESTRUCTURING");
console.log(studentName);
console.log(studentCourse);
console.log(idNumber);

let students = [
    student1,
    student2,
    student3
];

console.log("ALL STUDENTS");

for (let student of students) {
    student.displayInfo();
    student.introduce();
    student.printStudentAndSection();
    console.log("--------------------");
}