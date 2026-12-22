import {Service} from '@angular/core';

@Service()
export class LocalStorage {
  public getItem<T>(key: string): T | null {
    const value: string | null = localStorage.getItem(key);
    return value === null ? null : JSON.parse(value);
  }

  public setItem<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  public removeItem(key: string): void {
    localStorage.removeItem(key);
  }
}
