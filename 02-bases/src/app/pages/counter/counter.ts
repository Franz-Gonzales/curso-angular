import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {

  contador = 15;
  counterSignal = signal(10);

  total = computed(() => this.contador * this.counterSignal());

  constructor(){
    effect(() =>{
      console.log(`El nuevo total es: ${this.total()}`);
    })
  }
  incrementar(value: number) {
    this.contador += value;
    this.counterSignal.update((current => current + value));
  }

  restarCounter(){
    this.contador = 10;
    this.counterSignal.set(10);
  }
}
