import {Component, inject, signal, WritableSignal} from '@angular/core';
import {email, form, FormField, FormRoot, FieldTree, required, minLength} from '@angular/forms/signals';
import {Router} from '@angular/router';
import {firstValueFrom} from 'rxjs';
import {AuthStore} from '../stores/auth-store';
import {LoginRequest} from '../types';
import {HttpErrorResponse} from '@angular/common/http';

@Component({
  selector: 'app-login-page',
  imports: [FormRoot, FormField],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage {
  private readonly _authStore: AuthStore = inject(AuthStore);
  private readonly _router: Router = inject(Router);

  protected readonly _passwordVisible: WritableSignal<boolean> = signal(false);
  protected readonly _loginModel: WritableSignal<LoginRequest> = signal<LoginRequest>({
    email: '',
    password: '',
  });
  protected readonly _submissionError: WritableSignal<string> = signal('');

  protected readonly _loginForm: FieldTree<LoginRequest> = form(
    this._loginModel,
    (path) => {
      required(path.email, {message: 'Введите email'});
      email(path.email, {message: 'Неверный email'});
      required(path.password, {message: 'Введите пароль'});
      minLength(path.password, 6, {message: 'Неверный пароль'});
    },
    {
      submission: {
        action: async (field) => {
          this._submissionError.set('');
          try {
            await firstValueFrom(this._authStore.login(this._loginModel()));
            await this._router.navigate(['/places']);
            return undefined;
          } catch (error: unknown) {
            if (error instanceof HttpErrorResponse && error.status === 401) {
              return {
                kind: 'login-error',
                message: 'Неверный email или пароль',
                fieldTree: field,
              };
            }

            this._submissionError.set('Не удалось выполнить вход. Попробуйте еще раз.');
            return;
          }
        },
      },
    },
  );
}
