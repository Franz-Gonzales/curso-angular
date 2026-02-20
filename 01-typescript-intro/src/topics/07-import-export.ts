import { taxCalculation, type Product } from './06-function-destructuring';

const shoppingCart: Product[] = [
    {
        name: 'Galxy S22',
        description: 'Un teléfono inteligente',
        price: 100,
        stock: 10
    },
    {
        name: 'iPad Pro',
        description: 'Una tablet de última generación',
        price: 500,
        stock: 5
    }
]

const [total, tax] = taxCalculation({ taxt: 0.20, products: shoppingCart });

console.log('Total', total);
console.log('Tax', tax);