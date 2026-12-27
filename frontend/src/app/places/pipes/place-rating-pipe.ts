import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'placeRating',
})
export class PlaceRatingPipe implements PipeTransform {
  public transform(value: number | null): string {
    return value === null ? '' : value.toFixed(1);
  }
}
