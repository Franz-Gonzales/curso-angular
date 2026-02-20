import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { RESTCountry } from '../interfaces/rest-countries.interface';
import { catchError, map, Observable, of, tap, throwError } from 'rxjs';
import { Country } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/country.mapper';
import { SearchInput } from '../components/search-input/search-input';

@Injectable({
  providedIn: 'root',
})
export class CountryService {

  private http = inject(HttpClient);
  private queryCacheCapital = new Map<string, Country[]>();
  private queryCacheCountry = new Map<string, Country[]>();
  private queryCacheRegion = new Map<string, Country[]>();
  apiUrl = environment.apiUrlCountries;


  // TODO: Implementar búsqueda por capital
  searchByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    if (this.queryCacheCapital.has(query)) {
      return of(this.queryCacheCapital.get(query)!);
    }

    console.log(`Llegando al servidor por ${query}`);

    return this.http.get<RESTCountry[]>(`${this.apiUrl}/capital/${query}`)
      .pipe(
        map((resp) => CountryMapper.mapRESTCountriesToCountryArray(resp)),
        tap((countries) => this.queryCacheCapital.set(query, countries)),
        catchError((err) => {
          console.log('Error fetching: ', err);

          return throwError(() => new Error('Error fetching countries by capital: ' + query));
        })
      )
  }

  // TODO: Implementar búsqueda por nombre de país
  serachByCountry(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    if (this.queryCacheCountry.has(query)) {
      return of(this.queryCacheCountry.get(query) ?? []);
    }

    console.log(
      `Llegando al servidor por ${query}`
    );

    return this.http.get<RESTCountry[]>(`${this.apiUrl}/name/${query}`)
      .pipe(
        map((resp) => CountryMapper.mapRESTCountriesToCountryArray(resp)),
        tap((countries) => this.queryCacheCountry.set(query, countries)),
        catchError((err) => {
          console.log('Error fetching: ', err);

          return throwError(() => new Error('Error fetching countries by name: ' + query));
        })
      )
  }


  // TODO: Implementar búsqueda por código de país
  searchCountryByAlphaCode(code: string): Observable<Country> {
    code = code.toLowerCase();

    return this.http.get<RESTCountry[]>(`${this.apiUrl}/alpha/${code}`)
      .pipe(
        map((resp) => CountryMapper.mapRESTCountriesToCountryArray(resp)),
        map((countries) => {
          const country = countries.at(0);
          if (!country) throw new Error('País no encontrado con code: ' + code);
          return country;
        }),
        catchError((err) => {
          console.log('Error fetching: ', err);

          return throwError(() => new Error('Error al obtener el país con code: ' + code));
        })
      )
  }

  // TODO: Implementar búsqueda por región
  searchByRegion(region: string): Observable<Country[]> {

    if (this.queryCacheRegion.has(region)) {
      return of(this.queryCacheRegion.get(region)!);
    }

    console.log(
      `Llegando al servidor por el ${region}`
    );

    return this.http.get<RESTCountry[]>(`${this.apiUrl}/region/${region}`)
      .pipe(
        map((resp) => CountryMapper.mapRESTCountriesToCountryArray(resp)),
        tap((countries) => this.queryCacheRegion.set(region, countries)),
        catchError((err) => {
          console.log('Error fetching: ', err);

          return throwError(() => new Error('Error fetching countries by region: ' + region));
        })
      );
  }
}
