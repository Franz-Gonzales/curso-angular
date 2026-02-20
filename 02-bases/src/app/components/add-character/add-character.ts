import { Component, input, output, signal } from '@angular/core';
import { Character } from '../../interfaces/character-interface';

@Component({
  selector: 'app-add-character',
  imports: [],
  templateUrl: './add-character.html',
})
export class AddCharacter {
  name = signal('');
  power = signal(0);

  newCharacter = output<Character>();

  addCharacter() {

    if(!this.name() || this.power() <= 0) return;

    const character: Character = {
      id: Math.floor(Math.random() * 1000),
      name: this.name(),
      power: this.power()
    }

    console.log(character);

    this.newCharacter.emit(character);
    this.resetFields();
  }

  resetFields(){
    this.name.set('');
    this.power.set(0);
  }
}

