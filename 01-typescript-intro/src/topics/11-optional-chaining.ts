export interface Passenger {
    name: string;
    age: number;
    children?: string[];
}

const passenger1: Passenger = {
    name: 'Carlos',
    age: 30,
    children: ['Megan', 'Sophie']
}

const passenger2: Passenger = {
    name: 'Ana',
    age: 25
}

const countChildren = (passenger: Passenger): number => {

    let howManyChildren = passenger.children?.length ?? 0;

    console.log(`El ${passenger.name} tine ${howManyChildren} hijos.`);
    
    return howManyChildren;
}

countChildren(passenger1);
countChildren(passenger2);