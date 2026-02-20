interface AudioPlayer {
    volume: number;
    duration: number;
    song: string;
    details: Details;
}

interface Details{
    author: string;
    year: number; 
}


const audioPlayer: AudioPlayer = {
    volume: 90,
    duration: 36,
    song: 'Enter Sandman',
    details: {
        author: 'Metallica',
        year: 1991
    }
}

// Desestructuramos el objeto 

const { song, duration, details } = audioPlayer;
const { author } = details;

console.log('Song:', song);
console.log('Duration:', duration);
console.log('Author:', author);



// .DESESTRUCTURACIÓN DE ARRAYS

const dbz: string[] = ['Goku', 'Vegeta', 'Trunks', 'Gohan'];

const [ p1, p2, , p4 ] = dbz;

console.log('Personaje 1:', p1);
console.log('Personaje 2:', p2);
console.log('Personaje 4:', p4);


export {};