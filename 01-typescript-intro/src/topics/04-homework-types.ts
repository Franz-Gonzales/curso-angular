interface SuperHero {
    name: string;
    age: number;
    powers: Address;
    showAddress: () => string;
}

interface Address {
    street: string;
    city: string;
    country: string;
}


const superHero: SuperHero = {
    name: 'Spiderman',
    age: 30,
    powers: {
        street: 'Main St',
        city: 'New York',
        country: 'USA'
    },
    showAddress() {
        return `La dirección de ${this.name} es ${this.powers.street}, ${this.powers.city}, ${this.powers.country}`;
    },
}


const address = superHero.showAddress();
console.log(address);

export{}