import { Component, signal } from '@angular/core';
import { Card } from "../../components/card/card";
import { AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { interval, map, tap } from 'rxjs';

const client1 = {
  name: 'Franz',
  gender: 'male',
  age: 23,
  address: 'Alto Sucre'
};

const client2 = {
  name: 'Megan',
  gender: 'female',
  age: 22,
  address: 'Sacaba Cocha'
};

@Component({
  selector: 'app-uncommon-page',
  imports: [Card, I18nSelectPipe, I18nPluralPipe, SlicePipe, JsonPipe, UpperCasePipe, KeyValuePipe, AsyncPipe, TitleCasePipe],
  templateUrl: './uncommon-page.html',
})
export default class UncommonPage {

  // I18nSelectPipe
  client = signal(client1);
  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla',
  }

  changeClient() {
    if (this.client() === client1) {
      this.client.set(client2);
      return;
    }

    this.client.set(client1);
  }

  clientMap = signal({
    '=0': 'no tenemos ningún cliente esperando.',
    '=1': 'tenemos un cliente esperando.',
    '=2': 'tenemos dos clientes esperando.',
    other: 'tenemos # clientes esperando.'
  })


  // I18nPluralPipe
  clients = signal([
    'Franz',
    'Megan',
    'Sofia',
    'Alisandra',
    'Camila',
    'Carlos'
  ]);

  deleteClient() {
    this.clients.update(client => client.slice(1));
  }

  //KeyValuePipe
  person = {
    name: 'Franz',
    age: 23,
    address: 'Alto Sucre'
  };

  // Async Pipe
  promiseValue: Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Tenemos data de promesa');
      console.log('Promesa finalizada');

    }, 3000);
  });

  // Async Pipe con Observable -> Para los observables el Async es el que se encarga de hacer el subscribe y el unsubscribe, por lo que no es necesario hacerlo manualmente
  myObservableTimer = interval(2000).pipe(
    map(value => value + 1),
    tap(value => console.log('tap', value))
  )
}
