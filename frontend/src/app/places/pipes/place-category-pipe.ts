import {Pipe, PipeTransform} from '@angular/core';
import {PlaceCategory} from '../types';

@Pipe({
  name: 'placeCategory',
})
export class PlaceCategoryPipe implements PipeTransform {
  public transform(category: PlaceCategory, forTab: boolean = false): string {
    switch (category) {
      case 'hotel':
        return forTab ? 'Отели' : 'Отель';
      case 'restaurant':
        return forTab ? 'Рестораны' : 'Ресторан';
      case 'entertainment':
        return 'Развлечения';
      case 'nature':
        return 'Природа';
      case 'culture':
        return 'Культура';
      case 'architecture':
        return 'Архитектура';
      case 'spa':
        return 'СПА и релакс';
      default:
        return category;
    }
  }
}
