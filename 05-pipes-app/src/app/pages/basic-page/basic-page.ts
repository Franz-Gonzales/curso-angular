import { DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, effect, inject, LOCALE_ID, signal } from '@angular/core';
import { Locale, LocaleService } from '../../services/locale.service';

@Component({
  selector: 'app-basic-page',
  imports: [LowerCasePipe, UpperCasePipe, TitleCasePipe, DatePipe],
  templateUrl: './basic-page.html',
})
export default class BasicPage {
  nameLower = signal('franz');
  nameUpper = signal('FRANZ');
  fullName = signal('frAnz gOnZaLes');

  localeService = inject(LocaleService);
  currentLocale = signal(inject(LOCALE_ID));

  customDate = signal(new Date());

  tickingDateEffect = effect((onCleanup) =>{
    const interval = setInterval(() => {
      this.customDate.set(new Date());
    }, 1000);

    onCleanup(() => {
      clearInterval(interval);
    });
  });

  changeLocale(locale: Locale){
    this.localeService.changeCurrentLocale(locale);
  }
}
