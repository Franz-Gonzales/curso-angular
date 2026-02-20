import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../interfaces/character-interface';

const saveToLocalStorage = () : Character[] => {
  const characters = localStorage.getItem('characters');
  return characters ? JSON.parse(characters) : [];
}

@Injectable({
  providedIn: 'root',
})
export class DragonballService {

  characters = signal<Character[]>(saveToLocalStorage());
  // characters = signal<Character[]>([
  //   { id: 1, name: 'Goku', power: 9005 },
  //   { id: 2, name: 'Vegeta', power: 81500 },
  // ]);

  saveToLocalStorage = effect(() => {
    // console.log(`Character count ${this.characters().length}`);
    localStorage.setItem('characters', JSON.stringify(this.characters()));
  });

  addCharacter(character: Character){
    this.characters.update(list => [...list, character]);
  }
}
