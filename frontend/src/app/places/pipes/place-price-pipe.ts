import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'placePrice',
})
export class PlacePricePipe implements PipeTransform {
  public transform(value: number | null): string {
    return value === null ? '' : '€'.repeat(value);
  }
}
