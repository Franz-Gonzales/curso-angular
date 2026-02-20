const skills: string[] = ['jugar', 'comer', 'saltar', 'dormir'];

interface User{
    name: string;
    apellido: string;
    altura: number;
    isDeveloper?: boolean;
    skills: string[];
}

const usuario: User = {
    name: 'Franz',
    apellido: 'García',
    altura: 1.80,
    // isDeveloper: true,
    skills: ['jugar', 'comer', 'saltar', 'dormir']
}

usuario.name = 'Cinthia';

console.table(usuario);

export{}