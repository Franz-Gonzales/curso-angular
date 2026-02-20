import { Component, effect, input, linkedSignal, output, signal } from '@angular/core';

@Component({
  selector: 'app-search-input',
  imports: [],
  templateUrl: './search-input.html',
})
export class SearchInput {

  placeholder = input<string>('Buscar');
  valueSeach = output<string>();
  initialValue = input<string>();

  inputValue = linkedSignal<string>(() => this.initialValue() ?? '');  // linkedSignal sirve para crear una señal que está vinculada a un input, de modo que su valor se actualiza automáticamente cuando el input cambia. En este caso, se inicializa con el valor de initialValue, y cada vez que el usuario escribe en el campo de búsqueda, inputValue se actualiza con el nuevo valor.
  debounceTime = input<number>(500);

  modificarValor(valor: string) {
    this.valueSeach.emit(valor);
  }

  debounceEffect = effect((onCleanup) => {
    const valor = this.inputValue();

    const timeout = setTimeout(() => {
      this.valueSeach.emit(valor);
    }, this.debounceTime());

    onCleanup(() => clearTimeout(timeout));

  })
}
