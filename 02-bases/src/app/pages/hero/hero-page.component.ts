import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero-page.component',
  imports: [UpperCasePipe],
  templateUrl: './hero-page.component.html',
  styleUrl: './hero-page.component.css',
})
export class HeroPageComponent {

  name = signal('Ironman');
  age = signal(45);

  heroDescription = computed(() => `${this.name()} tiene ${this.age()} años`);

  nameCapitalized = computed(() => this.name().toUpperCase());

  // getHeroDescription(){
  //   return `${this.name()} tiene ${this.age()} años`;
  // }


  changeHero(){
    this.name.set('Spiderman');
    this.age.set(22);
  }

  resetForm(){
    this.name.set('Ironman');
    this.age.set(45);
  }

  chageAge(){
    this.age.set(60);
    // this.age.update(current => current + 1);
  }
}
