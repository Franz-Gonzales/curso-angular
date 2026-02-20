function addNumbers(a: number, b: number): number{
    return a + b;
}

const sumNumbreString = (a: number, b: number): string => {
    return `The sum is ${a + b}`;
}   

function printResult(num1: number, number2?: number, base: number = 10){
    return num1 * base;
}


const um: number = addNumbers(5, 10);
const sumString: string = sumNumbreString(5, 10);
const result: number = printResult(5);
console.log({ um, sumString, result });


// ========================================================================================

interface User {
    name: string;
    lastname: string;
    logros: number;
    showLogros: () => void;
}

const masterUser = ( user: User, victorias: number) => {
    user.logros += victorias; 
}

const usuario: User = {
    name: 'Franz',
    lastname: 'García',
    logros: 0,
    showLogros() {
        console.log(`El usuario ${this.name} ${this.lastname} tiene ${this.logros} logros`);
        
    }
}

masterUser(usuario, 5);
masterUser(usuario, 3);
usuario.showLogros();

export{}