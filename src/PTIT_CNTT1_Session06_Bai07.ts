class Student {
    private id: number;
    private name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }

    getId(): number {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    setName(newName: string): void {
        this.name = newName;
    }
}

let allStudents: Student[] = [];

class Classroom {
    private students: Student[] = [];

    showStudents(): void {
        this.students.forEach(student => {
            console.log(`ID: ${student.getId()}, Name: ${student.getName()}`);
        });
    }

    addStudent(student: Student): void {
        this.students.push(student);
    }

    filterStudent(id: number): Student | undefined {
        return this.students.find(student => student.getId() === id);
    }

    addStudentInClass(id: number): void {
        const studentIndex = allStudents.findIndex(student => student.getId() === id);
        if (studentIndex !== -1) {
            const student = allStudents[studentIndex];
            this.addStudent(student);
            allStudents.splice(studentIndex, 1);
        }
    }

    removeStudent(id: number): void {
        const studentIndex = this.students.findIndex(student => student.getId() === id);
        if (studentIndex !== -1) {
            const student = this.students[studentIndex];
            this.students.splice(studentIndex, 1);
            allStudents.push(student);
        } else {
            console.log(`INVALID`);
        }
    }

    editStudent(id: number, newName: string): void {
        const student = this.students.find(student => student.getId() === id);
        if (student) {
            student.setName(newName);
        } else {
            console.log(`INVALID`);
        }
    }
}

const student1 = new Student(1, "Nguyen Van A");
const student2 = new Student(2, "Nguyen Van B");
const student3 = new Student(3, "Nguyen Van C");
const student4 = new Student(4, "Nguyen Van D");
const student5 = new Student(5, "Nguyen Van E");
const student6 = new Student(6, "Nguyen Van F");

allStudents.push(student1, student2, student3, student4, student5, student6);

const classroom1 = new Classroom();
const classroom2 = new Classroom();

classroom1.addStudentInClass(1);
classroom1.addStudentInClass(2);
classroom1.addStudentInClass(3);
console.log(" ");
classroom2.addStudentInClass(4);
classroom2.addStudentInClass(5);
classroom2.addStudentInClass(6);
console.log(" ");
classroom1.showStudents();
console.log(" ");
classroom2.showStudents();
console.log(" ");
classroom1.removeStudent(1);
classroom1.editStudent(2, "Nguyen Van B Updated");
classroom1.showStudents();

allStudents.forEach(student => {
    console.log(`ID: ${student.getId()}, Name: ${student.getName()}`);
});