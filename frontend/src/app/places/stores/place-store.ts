import {PlaceRepository} from '../repositories/place-repository';
import {computed, inject, Service, signal, Signal, WritableSignal, effect} from '@angular/core';
import {catchError, EMPTY, finalize, map, Observable, tap, filter, takeUntil} from 'rxjs';
import {
  PlaceCategory,
  Place,
  PlaceResponse,
  PlaceListResponse,
  FavoriteAddResponse,
  FavoriteDeleteResponse
} from '../types';
import {API_URL} from '../../app.config';
import {toObservable} from '@angular/core/rxjs-interop';
import {AuthStore} from '../../auth/stores/auth-store';

@Service()
export class PlaceStore {
  private readonly _placeRepository: PlaceRepository = inject(PlaceRepository);
  private readonly _apiUrl: string = inject(API_URL);
  private readonly _authStore: AuthStore = inject(AuthStore);
  private readonly _sessionEnded$: Observable<boolean> = toObservable(this._authStore.isLoggedIn).pipe(
    filter(isLoggedIn => !isLoggedIn)
  );

  private readonly _places: WritableSignal<PlaceResponse[]> = signal([]);
  private readonly _isLoading: WritableSignal<boolean> = signal(false);
  private readonly _hasError: WritableSignal<boolean> = signal(false);

  private readonly _favorites: WritableSignal<PlaceResponse[]> = signal([]);
  private readonly _isFavoritesLoading: WritableSignal<boolean> = signal(false);
  private readonly _hasFavoritesError: WritableSignal<boolean> = signal(false);
  private readonly _hasFavoritesLoaded: WritableSignal<boolean> = signal(false);
  private readonly _isFavoriteUpdating: WritableSignal<boolean> = signal(false);

  public readonly places: Signal<Place[]> = computed(() => this._places().map(place => ({
    ...place,
    isFavorite: this._favorites().some(favorite => favorite.id === place.id)
  })));
  public readonly isLoading: Signal<boolean> = this._isLoading.asReadonly();
  public readonly hasError: Signal<boolean> = this._hasError.asReadonly();

  public readonly favorites: Signal<Place[]> = computed(() => this._favorites().map(place => ({
    ...place,
    isFavorite: true
  })));
  public readonly favoritesCount: Signal<number> = computed(() => this._favorites().length);
  public readonly isFavoritesLoading: Signal<boolean> = this._isFavoritesLoading.asReadonly();
  public readonly hasFavoritesError: Signal<boolean> = this._hasFavoritesError.asReadonly();
  public readonly hasFavoritesLoaded: Signal<boolean> = this._hasFavoritesLoaded.asReadonly();

  constructor() {
    effect((): void => {
      if (!this._authStore.isLoggedIn()) {
        this._reset();
      }
    });
  }

  public loadPlaces(category: PlaceCategory | null): Observable<PlaceListResponse> {
    this._isLoading.set(true);
    this._hasError.set(false);

    return this._placeRepository.getPlaces(category).pipe(
      tap((response: PlaceListResponse): void => {
        this._places.set(response.items.map(place => this._normalizePlace(place)));
      }),
      catchError((): Observable<never> => {
        this._hasError.set(true);
        return EMPTY;
      }),
      takeUntil(this._sessionEnded$),
      finalize((): void => {
        this._isLoading.set(false);
      })
    );
  }

  public loadFavorites(): Observable<PlaceListResponse> {
    this._isFavoritesLoading.set(true);
    this._hasFavoritesError.set(false);

    return this._placeRepository.getFavorites().pipe(
      tap((response: PlaceListResponse): void => {
        this._favorites.set(response.items.map(place => this._normalizePlace(place)));
        this._hasFavoritesLoaded.set(true);
      }),
      catchError((): Observable<never> => {
        this._hasFavoritesError.set(true);
        return EMPTY;
      }),
      takeUntil(this._sessionEnded$),
      finalize((): void => {
        this._isFavoritesLoading.set(false);
      })
    );
  }

  public toggleFavorite(place: Place): Observable<void> {
    if (this._isFavoritesLoading() || this._hasFavoritesError() || this._isFavoriteUpdating()) {
      return EMPTY;
    }

    this._isFavoriteUpdating.set(true);

    const request: Observable<FavoriteAddResponse | FavoriteDeleteResponse> = place.isFavorite
      ? this._placeRepository.removeFavorite(place.id).pipe(
        tap((): void => {
          this._favorites.update(favorites => favorites.filter(favorite => favorite.id !== place.id));
        })
      )
      : this._placeRepository.addFavorite(place.id).pipe(
        tap((response: FavoriteAddResponse): void => {
          this._favorites.update(favorites => [this._normalizePlace(response.place), ...favorites]);
        })
      );

    return request.pipe(
      map((): void => undefined),
      catchError((): Observable<never> => {
        alert('Не удалось обновить избранное');
        return EMPTY;
      }),
      takeUntil(this._sessionEnded$),
      finalize((): void => {
        this._isFavoriteUpdating.set(false);
      })
    );
  }

  private _normalizePlace(place: PlaceResponse): PlaceResponse {
    return {...place, imageUrl: new URL(place.imageUrl, this._apiUrl).href};
  }

  private _reset(): void {
    this._places.set([]);
    this._favorites.set([]);
    this._isLoading.set(false);
    this._hasError.set(false);
    this._isFavoritesLoading.set(false);
    this._hasFavoritesError.set(false);
    this._hasFavoritesLoaded.set(false);
    this._isFavoriteUpdating.set(false);
  }
}
