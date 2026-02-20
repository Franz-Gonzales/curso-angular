// Los Decoradores son funciones que se pueden aplicar a clases, métodos, propiedades o parámetros para modificar su comportamiento. Son una característica experimental de TypeScript y se utilizan ampliamente en frameworks como Angular para agregar metadatos y funcionalidades adicionales a las clases.

// En TypeScript, los decoradores se definen como funciones que reciben ciertos argumentos dependiendo del tipo de decorador. Por ejemplo, un decorador de clase recibe el constructor de la clase como argumento, mientras que un decorador de método recibe el prototipo de la clase, el nombre del método y el descriptor del método.


function classDecorator<T extends { new(...args: any[]): {} }>(
    constructor: T
) {
    return class extends constructor {
        newProperty = 'New Property';
        hello = 'override';
    }
}

@classDecorator
class MyClass {
    public myProperty: string = 'Hello World';

    constructor() {
        console.log('MyClass constructor called');
    }

    pintMethod(){
        console.log('Hola Mundo');
    }
}

console.log(MyClass);

const myClassInstance = new MyClass();
console.log(myClassInstance);


// Quiero que hagas ejemplos de uso de decoradores para métodos, propiedades y parámetros.

function methodDecorator(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const originalMethod = descriptor.value;

    descriptor.value = function(...args: any[]) {
        console.log(`Method ${propertyKey} is called with arguments: ${args.join(', ')}`);
        return originalMethod.apply(this, args);
    }

    return descriptor;
}

function propertyDecorator(target: any, propertyKey: string) {
    let value = target[propertyKey];

    const getter = () => {
        console.log(`Getting value of ${propertyKey}: ${value}`);
        return value;
    }

    const setter = (newValue: any) => {
        console.log(`Setting value of ${propertyKey} to: ${newValue}`);
        value = newValue;
    }

    Object.defineProperty(target, propertyKey, {
        get: getter,
        set: setter,
        enumerable: true,
        configurable: true
    });
}

function parameterDecorator(target: any, propertyKey: string, parameterIndex: number) {
    console.log(`Parameter at index ${parameterIndex} in method ${propertyKey} is decorated`);
}

class ExampleClass {
    @propertyDecorator
    public myProperty: string = 'Hello';

    @methodDecorator
    public myMethod(@parameterDecorator param1: string, @parameterDecorator param2: number) {
        console.log(`Executing myMethod with param1: ${param1} and param2: ${param2}`);
    }
}

const exampleInstance = new ExampleClass();
exampleInstance.myProperty = 'World';
console.log(exampleInstance.myProperty);
exampleInstance.myMethod('Test', 42);   
