import { Component, input } from '@angular/core';

@Component({
  selector: 'app-gifs-item',
  imports: [],
  templateUrl: './gifs-item.html',
})
export class GifsItem {

  imageUrl = input<string>();

}
