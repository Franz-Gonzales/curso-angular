import { Component, effect, inject, linkedSignal, signal } from '@angular/core';
import { CountryList } from "../../components/country-list/country-list";
import { CountryService } from '../../services/country.service';
import { Region } from './types/region';
import { rxResource } from '@angular/core/rxjs-interop';
import { Country } from '../../interfaces/country.interface';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';


function validateQueryParam(queryParam: string): Region {
  queryParam = queryParam.toLowerCase();

  const validRegions: Record<string, Region> = {
    'africa': 'Africa',
    'americas': 'Americas',
    'asia': 'Asia',
    'europe': 'Europe',
    'oceania': 'Oceania',
    'antarctic': 'Antarctic',
  };

  return validRegions[queryParam] ?? 'Americas';
}

@Component({
  selector: 'app-by-region',
  imports: [CountryList],
  templateUrl: './by-region.html',
})
export class ByRegion {

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ]

  countryService = inject(CountryService);

  activateRoutes = inject(ActivatedRoute);
  route = inject(Router);

  queryParam = this.activateRoutes.snapshot.queryParamMap.get('region') ?? '';

  query = linkedSignal<Region>(() => validateQueryParam(this.queryParam));

  // queryEffect = effect(() => {
  //   console.log('query effect', this.query());
  // });

  regionCountriesResource = rxResource<Country[], { region: Region }>({
    params: () => ({ region: this.query() }),
    stream: ({ params }) => {
      if (!params.region) return of([]);

      this.route.navigate(['/country/by-region'], {
        queryParams: {
          region: params.region,
        }
      });

      return this.countryService.searchByRegion(params.region);
    }
  });

}
