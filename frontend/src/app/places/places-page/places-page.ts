import {Component, computed, DestroyRef, inject, OnInit, signal, Signal, WritableSignal} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {ActivatedRoute, ParamMap, Router} from '@angular/router';
import {distinctUntilChanged, map, Observable, startWith, Subject, switchMap, tap} from 'rxjs';
import {PlaceState} from '../../shared/ui/place-state/place-state';
import {PlaceSkeleton} from '../place-skeleton/place-skeleton';
import {Place, PlaceCategory, PlaceListResponse} from '../types';
import {PlaceCard} from '../place-card/place-card';
import {PlaceCategoryPipe} from '../pipes';
import {PlaceDetails} from '../place-details/place-details';
import {PlaceStore} from '../stores/place-store';

@Component({
  imports: [PlaceCard, PlaceCategoryPipe, PlaceDetails, PlaceState, PlaceSkeleton],
  selector: 'app-places-page',
  styleUrl: './places-page.scss',
  templateUrl: './places-page.html',
})

export class PlacesPage implements OnInit {
  private readonly _retry$: Subject<void> = new Subject<void>();
  protected readonly _hasLoaded: WritableSignal<boolean> = signal(false);
  protected readonly _skeletons: readonly number[] = [1, 2, 3, 4, 5, 6];

  private readonly _placeStore: PlaceStore = inject(PlaceStore);
  private readonly _route: ActivatedRoute = inject(ActivatedRoute);
  private readonly _router: Router = inject(Router);
  private readonly _destroyRef: DestroyRef = inject(DestroyRef);
  private readonly _selectedPlaceId: WritableSignal<string | null> = signal(null);

  protected readonly _selectedCategory: WritableSignal<PlaceCategory | null> = signal(null);
  protected readonly _filteredPlaces: Signal<Place[]> = this._placeStore.places;
  protected readonly _selectedPlace: Signal<Place | null> = computed(() => this._filteredPlaces().find(place => place.id === this._selectedPlaceId()) ?? null);

  protected readonly _isLoading: Signal<boolean> = this._placeStore.isLoading;
  protected readonly _hasError: Signal<boolean> = this._placeStore.hasError;

  protected readonly _categories: PlaceCategory[] = ['hotel', 'restaurant', 'entertainment', 'nature', 'culture', 'architecture', 'spa'];

  public ngOnInit(): void {
    this._placeStore.loadFavorites().pipe(takeUntilDestroyed(this._destroyRef)).subscribe();

    this._route.queryParamMap.pipe(
      map((params: ParamMap): PlaceCategory | null => {
        const category = params.get('category');
        return this._isCategory(category) ? category : null;
      }),
      distinctUntilChanged(),
      switchMap((category: PlaceCategory | null): Observable<PlaceListResponse> => {
        this._selectedCategory.set(category);
        this._closePlace();

        return this._retry$.pipe(
          startWith(undefined),
          switchMap((): Observable<PlaceListResponse> => this._placeStore.loadPlaces(category)),
          tap((): void => this._hasLoaded.set(true))
        );
      }),
      takeUntilDestroyed(this._destroyRef)
    ).subscribe();
  }

  protected _selectCategory(category: PlaceCategory | null): void {
    void this._router.navigate([], {
      relativeTo: this._route,
      queryParams: {category},
      queryParamsHandling: 'merge'
    });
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

  private _isCategory(value: unknown): value is PlaceCategory {
    return this._categories.some(category => category === value);
  }

  protected _retry(): void {
    this._retry$.next();
  }
}
