import {Component, input, InputSignal, output, OutputEmitterRef} from '@angular/core';

@Component({
  selector: 'app-place-state',
  templateUrl: './place-state.html',
  styleUrl: './place-state.scss'
})
export class PlaceState {
  public readonly imageSrc: InputSignal<string> = input.required<string>();
  public readonly imageWidth: InputSignal<number> = input.required<number>();
  public readonly imageHeight: InputSignal<number> = input.required<number>();
  public readonly title: InputSignal<string> = input.required<string>();
  public readonly description: InputSignal<string> = input.required<string>();
  public readonly loading: InputSignal<boolean> = input(false);
  public readonly actionText: InputSignal<string | null> = input<string | null>(null);
  public readonly actionIcon: InputSignal<string | null> = input<string | null>(null);
  public readonly pageHeading: InputSignal<boolean> = input(false);
  public readonly action: OutputEmitterRef<void> = output<void>();
}
