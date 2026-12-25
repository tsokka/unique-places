import {Component, inject, DestroyRef, OnInit} from '@angular/core';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {Router} from '@angular/router';
import {PlaceState} from '../../ui/place-state/place-state';
import {PlaceStore} from '../../../places/stores/place-store';
import {AuthStore} from '../../../auth/stores/auth-store';

@Component({
  selector: 'app-not-found-page',
  imports: [PlaceState],
  styleUrl: './not-found-page.scss',
  templateUrl: './not-found-page.html'
})
export class NotFoundPage implements OnInit {
  private readonly _router: Router = inject(Router);
  private readonly _placeStore: PlaceStore = inject(PlaceStore);
  private readonly _authStore: AuthStore = inject(AuthStore);
  private readonly _destroyRef: DestroyRef = inject(DestroyRef);

  public ngOnInit(): void {
    if (this._authStore.isLoggedIn() && !this._placeStore.hasFavoritesLoaded()) {
      this._placeStore.loadFavorites().pipe(takeUntilDestroyed(this._destroyRef)).subscribe();
    }
  }

  protected _goToPlaces(): void {
    void this._router.navigateByUrl('/places');
  }
}
