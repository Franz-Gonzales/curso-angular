import { Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";
import { CountryList } from "../../components/country-list/country-list";
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';
import { firstValueFrom, of } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-capital',
  imports: [SearchInput, CountryList],
  templateUrl: './by-capital.html',
})
export class ByCapital {

  countryService = inject(CountryService);
  activateRoutes = inject(ActivatedRoute);
  route = inject(Router);

  queryParam = this.activateRoutes.snapshot.queryParamMap.get('query') ?? '';
  query = linkedSignal<string>(() => this.queryParam);

  countryResource = rxResource<Country[], { query: string }>({
    params: () => ({
      query: this.query(),
    }),
    stream: ({ params }) => {
      console.log({query: params.query});
      if (!params.query) return of([]);

      this.route.navigate(['/country/by-capital'], {
        queryParams: {
          query: params.query,
        }
      });

      return this.countryService.searchByCapital(params.query);
    }
  });



  // countryResource = resource({
  //   params: () => ({ query: this.query() }),
  //   loader: async ({ params }) => {
  //     if  (!params.query) return [];

  //     return await firstValueFrom(this.countryService.searchByCapital(params.query));
  //   },
  // })



  // isLoading = signal(false);
  // isError = signal<string | null>(null);
  // countries = signal<Country[]>([]);

  // onSearch( query: string ) {

  //   if(this.isLoading()) return;
  //   this.isError.set(null);

  //   this.countryService.searchByCapital(query).subscribe({
  //     next: (countries) => {
  //       this.countries.set(countries);
  //       this.isLoading.set(false);
  //     },
  //     error: (err) => {
  //       this.countries.set([]);
  //       this.isLoading.set(false);
  //       this.isError.set(err);
  //     }
  //   });
  // }

}
