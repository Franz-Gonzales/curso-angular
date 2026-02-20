import { Component, input } from '@angular/core';
import { type Character } from '../../interfaces/character-interface';

@Component({
  selector: 'app-character-list',
  imports: [],
  templateUrl: './character-list.html',
})
export class CharacterList {
  characters = input<Character[]>();
  list = input<string>();
}
