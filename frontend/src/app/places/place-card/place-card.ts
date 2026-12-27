import {NgOptimizedImage} from '@angular/common';
import {Component, input, InputSignal, output, OutputEmitterRef} from '@angular/core';
import {Place} from '../types';
import {PlaceCategoryPipe, PlacePricePipe, PlaceRatingPipe} from '../pipes';
import {TooltipDirective} from '../../shared/ui/tooltip';

@Component({
  imports: [
    NgOptimizedImage,
    PlacePricePipe,
    PlaceRatingPipe,
    PlaceCategoryPipe,
    TooltipDirective,
  ],
  selector: 'app-place-card',
  styleUrl: './place-card.scss',
  templateUrl: './place-card.html',
})
export class PlaceCard {
  public readonly place: InputSignal<Place> = input.required<Place>();
  public readonly priority: InputSignal<boolean> = input(false);
  public readonly toggled: OutputEmitterRef<Place> = output<Place>({alias: 'toggle'});
  public readonly favoriteToggled: OutputEmitterRef<Place> = output<Place>();

  protected _toggle(): void {
    this.toggled.emit(this.place());
  }

  protected _toggleFavorite(): void {
    this.favoriteToggled.emit(this.place());
  }
}
