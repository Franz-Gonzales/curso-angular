export class Person{

    public name: string;
    public lastname: string;
    public age: number;
    private address: string;

    constructor(
        name: string,
        lastname: string,
        age: number,
        address: string = 'New York'
    ){
        this.name = name;
        this.lastname = lastname;
        this.age = age;
        this.address = address;
    }
}


// export class Employee extends Person {
//     constructor(
//         name: string,
//         age: number,
//         public salary: number,
//         public position: string,
//         public department: string
//     ){
//         super(name, age)
//     }
// }


export class Employee {

    public salary: number;
    public position: string;
    public department: string;
    public person: Person;

    constructor(
        salary: number,
        position: string,
        department: string,
        person: Person
    ){
        this.salary = salary;
        this.position = position;
        this.department = department;
        this.person = person;
    }
}

const person = new Person('John', 'Doe', 30, 'Manager');
const employee = new Employee(50000, 'Manager', 'Sales', person);

console.log('Person', employee);