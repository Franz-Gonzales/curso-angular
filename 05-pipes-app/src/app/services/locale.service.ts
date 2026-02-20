import { Injectable, signal } from '@angular/core';

export type Locale = 'es' | 'en' | 'fr'

@Injectable({
  providedIn: 'root',
})
export class LocaleService {
  private currentLocale = signal<Locale>('es')

  constructor(){
    this.currentLocale.set(
      localStorage.getItem('locale') as Locale ?? 'es'
    );
  }

  get getCurrentLocale() {
    return this.currentLocale()
  }

  changeCurrentLocale(locale: Locale) {
    this.currentLocale.set(locale)
    localStorage.setItem('locale', locale);
    window.location.reload();
  }
}
