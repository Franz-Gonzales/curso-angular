// DESESTRUCTURACION DE ARGUMENTOS 
export interface Product {
    name: string;
    description: string;
    price: number;
    stock: number;
}

const phone: Product = {
    name: 'Phone',
    description: 'Un teléfono inteligente',
    price: 100,
    stock: 10
}

const tablet : Product = {
    name: 'Tablet',
    description: 'Una tablet de última generación',
    price: 500,
    stock: 5
}


interface TaxCalculationOptions{
    taxt: number;
    products: Product[];
}

export function taxCalculation( options: TaxCalculationOptions): number[] {
    let total = 0; 
    options.products.forEach(product =>{
        total += product.price;
    })

    return [total, total * options.taxt];
}


const shoppingCart = [phone, tablet];
const tax = 0.15;

const [total, taxAmount] = taxCalculation({ taxt: tax, products: shoppingCart });

console.log('Total', total);
console.log('Tax', taxAmount);


export {};