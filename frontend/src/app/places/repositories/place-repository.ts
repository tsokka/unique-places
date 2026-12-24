import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {API_URL} from '../../app.config';
import {PlaceCategory, PlaceListResponse, FavoriteAddResponse, FavoriteDeleteResponse} from '../types';

@Service()
export class PlaceRepository {
  private readonly _http: HttpClient = inject(HttpClient);
  private readonly _apiUrl: string = inject(API_URL);

  public getPlaces(category: PlaceCategory | null): Observable<PlaceListResponse> {
    return this._http.get<PlaceListResponse>(`${this._apiUrl}/places`, {params: {category: category ?? 'all'}});
  }

  public getFavorites(): Observable<PlaceListResponse> {
    return this._http.get<PlaceListResponse>(`${this._apiUrl}/favorites`);
  }

  public addFavorite(placeId: string): Observable<FavoriteAddResponse> {
    return this._http.post<FavoriteAddResponse>(`${this._apiUrl}/favorites`, {placeId});
  }

  public removeFavorite(placeId: string): Observable<FavoriteDeleteResponse> {
    return this._http.delete<FavoriteDeleteResponse>(`${this._apiUrl}/favorites/${placeId}`);
  }
}
