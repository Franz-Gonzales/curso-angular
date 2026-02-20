import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '@environments/environment';
import { GifMapper } from '../mapper/gif.mapper';
import { GiphyResponse } from '../interfaces/giphy.interface';
import { Gif } from '../interfaces/gif.interface';
import { map, Observable, tap } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class GifsService {
  private http = inject(HttpClient);

  trendingGifs = signal<Gif[]>([]);
  isLoading = signal(false);

  private tredingPage = signal(0);

  trendingGifsGroups = computed<Gif[][]>(() => {
    const groups = [];

    for (let i = 0; i < this.trendingGifs().length; i += 3){
      groups.push(this.trendingGifs().slice(i, i + 3));
    }
    console.log(groups);
    return groups;
  });

  // searchHistory = signal<Record<string, Gif[]>>({});
  searchHistory = signal<Record<string, Gif[]>>(JSON.parse(localStorage.getItem('searchHistory') || '{}'));
  searchHistoryKeys = computed(() => Object.keys(this.searchHistory()));

  constructor() {
    this.loadTrendingGifs();
  }

  loadTrendingGifs() {

    if(this.isLoading()) return;

    this.isLoading.set(true);


    this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`, {
      params: {
        api_key: environment.gifsApiKey,
        limit: 20,
        offset: this.tredingPage() * 20,
      }
    }).subscribe(response => {
      const gifs = GifMapper.mapGiphyItemsToGifArray(response.data);
      this.trendingGifs.update((currentGifs) => [...currentGifs, ...gifs]);
      this.isLoading.set(false);
      this.tredingPage.update((page) => page + 1);
      console.log(gifs);
    });
  }

  onSearch(query: string): Observable<Gif[]> {
    this.isLoading.set(true);
    return this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`,{
      params: {
        api_key: environment.gifsApiKey,
        q: query,
        limit: 20,
      }
    }).pipe(
      map(({ data }) => data),
      map(items => GifMapper.mapGiphyItemsToGifArray(items)),

      // Historial con LocalStorage
      tap((gifs) => {
        this.searchHistory.update((thistory) => ({
          ...thistory,
          [query]: gifs,
        }));

        localStorage.setItem('searchHistory', JSON.stringify(this.searchHistory()));
      })

    );
  }

  getHistoyGifs(query: string): Gif[] {
    return  this.searchHistory()[query] ?? [];
  }
}
