import {Component, inject, signal, WritableSignal, Signal} from '@angular/core';
import {Router, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';
import {catchError, firstValueFrom, Observable, of} from 'rxjs';
import {AuthStore} from '../../../auth/stores/auth-store';
import {PlaceStore} from '../../../places/stores/place-store';

@Component({
  selector: 'app-main-layout',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  private readonly _router: Router = inject(Router);
  protected readonly _isLoggingOut: WritableSignal<boolean> = signal(false);
  protected readonly _authStore: AuthStore = inject(AuthStore);
  protected readonly _favoritesCount: Signal<number> = inject(PlaceStore).favoritesCount;

  protected async _logout(): Promise<void> {
    this._isLoggingOut.set(true);

    try {
      await firstValueFrom(this._authStore.logout().pipe(catchError((): Observable<void> => of(undefined))));
      await this._router.navigateByUrl('/login', {replaceUrl: true});
    } finally {
      this._isLoggingOut.set(false);
    }
  }
}
