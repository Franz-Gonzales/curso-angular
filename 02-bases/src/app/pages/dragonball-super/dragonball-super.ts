import { Component, inject, signal } from '@angular/core';
import { CharacterList } from '../../components/character-list/character-list';
import { AddCharacter } from '../../components/add-character/add-character';
import { DragonballService } from '../../services/dragonball.service';

@Component({
  selector: 'app-dragonball-super',
  imports: [CharacterList, AddCharacter],
  templateUrl: './dragonball-super.html',
  styleUrl: './dragonball-super.css',
})
export class DragonballSuper {

  public dragonballService = inject(DragonballService);

}
