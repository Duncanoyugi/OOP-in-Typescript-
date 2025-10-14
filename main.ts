// Abstract Superclass: Person
abstract class Person {
  private name: string;
  protected age: number;
  public nationality: string;

  constructor(name: string, age: number, nationality: string) {
    this.name = name;
    this.age = age;
    this.nationality = nationality;
  }

  public getName(): string {
    return this.name;
  }

  public setName(newName: string): void {
    this.name = newName;
  }

  public introduce(): void {
    console.log(`Hi, I am ${this.name}, aged ${this.age}, from ${this.nationality}.`);
  }

  // Abstract method
  public abstract getRole(): string;

  // Another abstract method for behavior
  public abstract describe(): string;
}

// Subclass: Student
class Student extends Person {
  private course: string;

  constructor(name: string, age: number, nationality: string, course: string) {
    super(name, age, nationality);
    this.course = course;
  }

  public getCourse(): string {
    return this.course;
  }

  public override introduce(): void {
    console.log(`Hi, I'm ${this.getName()}, a ${this.course} student from ${this.nationality}.`);
  }

  public getRole(): string {
    return "Student";
  }

  public describe(): string {
    return `${this.getName()} is a ${this.getRole()} studying ${this.course}.`;
  }
}

// Subclass: Teacher
class Teacher extends Person {
  private subject: string;

  constructor(name: string, age: number, nationality: string, subject: string) {
    super(name, age, nationality);
    this.subject = subject;
  }

  public override introduce(): void {
    console.log(`Hello, I'm ${this.getName()}, a ${this.subject} teacher from ${this.nationality}.`);
  }

  public getRole(): string {
    return "Teacher";
  }

  public describe(): string {
    return `${this.getName()} is a ${this.getRole()} who teaches ${this.subject}.`;
  }
}

// --- Usage ---
const student = new Student("Alice", 22, "Kenyan", "Computer Science");
const teacher = new Teacher("Dr. Brian", 45, "Kenyan", "Artificial Intelligence");

student.introduce();
teacher.introduce();

console.log(student.describe());
console.log(teacher.describe());

student.setName("Alice Otieno");
console.log(`Updated name: ${student.getName()}`);
console.log(`Student's course: ${student.getCourse()}`);
console.log(`Teacher's role: ${teacher.getRole()}`);