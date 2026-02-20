export function whatsMyType<T>(argument: T): T{
    return argument;
}

const myString = whatsMyType<string>('Hello World');
const myNumber = whatsMyType<number>(42);
const myBoolean = whatsMyType<boolean>(true);

console.log('myString', myString.split(' '));
console.log('myNumber', myNumber.toFixed(2));
console.log('myBoolean', myBoolean.valueOf());