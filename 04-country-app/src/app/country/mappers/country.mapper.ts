import { Country } from "../interfaces/country.interface";
import { RESTCountry } from "../interfaces/rest-countries.interface";

export class CountryMapper{
  static mapRESTCountriesToCountryInterface(item: RESTCountry): Country {
    return {
      cca2: item.cca2,
      flag: item.flag,
      flagSvg: item.flags.svg,
      name: item.translations?.['spa']?.common || item.name.common,
      capital: item.capital ? item.capital[0] : 'No capital',
      population: item.population,

      region: item.region,
      subRegion: item.subregion,
    }
  }

  static mapRESTCountriesToCountryArray(items: RESTCountry[]): Country[] {
    return items.map(this.mapRESTCountriesToCountryInterface);
  }
}
