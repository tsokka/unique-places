import {Component, computed, DestroyRef, inject, OnInit, signal, Signal, WritableSignal} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {Router} from '@angular/router';
import {Observable, startWith, Subject, switchMap} from 'rxjs';
import {PlaceCard} from '../place-card/place-card';
import {PlaceDetails} from '../place-details/place-details';
import {PlaceState} from '../../shared/ui/place-state/place-state';
import {PlaceSkeleton} from '../place-skeleton/place-skeleton';
import {PlaceStore} from '../stores/place-store';
import {Place, PlaceListResponse} from '../types';

@Component({
  selector: 'app-favorites-page',
  imports: [PlaceCard, PlaceDetails, PlaceState, PlaceSkeleton],
  templateUrl: './favorites-page.html',
  styleUrl: './favorites-page.scss'
})
export class FavoritesPage implements OnInit {
  private readonly _placeStore: PlaceStore = inject(PlaceStore);
  private readonly _router: Router = inject(Router);
  private readonly _destroyRef: DestroyRef = inject(DestroyRef);
  private readonly _retry$: Subject<void> = new Subject<void>();
  private readonly _selectedPlaceId: WritableSignal<string | null> = signal(null);

  protected readonly _favorites: Signal<Place[]> = this._placeStore.favorites;
  protected readonly _isLoading: Signal<boolean> = this._placeStore.isFavoritesLoading;
  protected readonly _hasError: Signal<boolean> = this._placeStore.hasFavoritesError;
  protected readonly _hasLoaded: Signal<boolean> = this._placeStore.hasFavoritesLoaded;
  protected readonly _skeletons: readonly number[] = [1, 2, 3, 4, 5, 6];
  protected readonly _selectedPlace: Signal<Place | null> = computed(() =>
    this._favorites().find(place => place.id === this._selectedPlaceId()) ?? null
  );

  public ngOnInit(): void {
    this._retry$.pipe(
      startWith(undefined),
      switchMap((): Observable<PlaceListResponse> => this._placeStore.loadFavorites()),
      takeUntilDestroyed(this._destroyRef)
    ).subscribe();
  }

  protected _openPlace(place: Place): void {
    this._selectedPlaceId.set(place.id);
  }

  protected _closePlace(): void {
    this._selectedPlaceId.set(null);
  }

  protected _toggleFavorite(place: Place): void {
    this._placeStore.toggleFavorite(place).pipe(takeUntilDestroyed(this._destroyRef)).subscribe();
  }

  protected _retry(): void {
    this._retry$.next();
  }

  protected _goToPlaces(): void {
    void this._router.navigateByUrl('/places');
  }
}
