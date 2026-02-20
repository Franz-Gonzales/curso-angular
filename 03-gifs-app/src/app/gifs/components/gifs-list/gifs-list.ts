import { Component, input } from '@angular/core';
import { GifsItem } from "../gifs-item/gifs-item";
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'app-gifs-list',
  imports: [GifsItem],
  templateUrl: './gifs-list.html',
})
export class GifsList {

  gifs = input<Gif[]>([]);
}
