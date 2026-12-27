import {Component, input, InputSignal, output, OutputEmitterRef, computed, Signal} from '@angular/core';
import {Place} from '../types';
import {PlaceCategoryPipe, PlacePricePipe, PlaceRatingPipe} from '../pipes';

@Component({
  imports: [PlaceCategoryPipe, PlacePricePipe, PlaceRatingPipe],
  host: {'(document:keydown.escape)': '_close()'},
  selector: 'app-place-details',
  styleUrl: './place-details.scss',
  templateUrl: './place-details.html',
})
export class PlaceDetails {
  public readonly place: InputSignal<Place> = input.required<Place>();
  public readonly closed: OutputEmitterRef<void> = output<void>({alias: 'close'});
  public readonly favoriteToggled: OutputEmitterRef<Place> = output<Place>();

  protected readonly _paragraphs: Signal<string[]> = computed(() => this.place().description.split('\n\n'));

  protected _close(): void {
    this.closed.emit();
  }

  protected _toggleFavorite(): void {
    this.favoriteToggled.emit(this.place());
  }
}
