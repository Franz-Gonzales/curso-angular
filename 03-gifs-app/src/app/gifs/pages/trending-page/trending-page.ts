import { AfterViewInit, Component, ElementRef, inject, viewChild } from '@angular/core';
import { GifsList } from "../../components/gifs-list/gifs-list";
import { GifsService } from '../../services/gifs.service';
import { ScrollStateService } from 'src/app/shared/services/scroll-state.service';

// const imageUrls: string[] = [
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-1.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-2.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-3.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-4.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-5.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-6.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-7.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-8.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-9.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-10.jpg",
//     "https://flowbite.s3.amazonaws.com/docs/gallery/square/image-11.jpg"
// ];

@Component({
  selector: 'app-trending-page',
  // imports: [GifsList],
  templateUrl: './trending-page.html',
})
export default class TrendingPage implements AfterViewInit {

  // imageUrls = imageUrls;

  gifsService = inject(GifsService);
  scrollStateService = inject(ScrollStateService);

  scrollDivRef = viewChild<ElementRef<HTMLDivElement>>('groupDiv');

  ngAfterViewInit(): void {
    const element = this.scrollDivRef()?.nativeElement;
    if (!element) return;

    element.scrollTop = this.scrollStateService.trenfinScrollState();
  }

  onScroll(event: Event) {
    const element = this.scrollDivRef()?.nativeElement;

    if (!element) return;

    const scrollTop = element.scrollTop;         // Distancia desde el top del scroll
    const clientHeight = element.clientHeight;  // Altura del elemento visible
    const scrollHeight = element.scrollHeight;  // Altura total del contenido, incluyendo lo no visible


    const isABottom = (scrollTop + clientHeight + 300) >= scrollHeight;

    this.scrollStateService.trenfinScrollState.set(scrollTop);

    console.log({ scrollTotal: scrollTop + clientHeight, scrollHeight });

    if (isABottom) {
      this.gifsService.loadTrendingGifs();
    }

  }
}
