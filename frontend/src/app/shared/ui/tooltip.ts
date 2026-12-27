import {Directive, ElementRef, inject, input, InputSignal, OnDestroy, Renderer2} from '@angular/core';

@Directive({
  selector: '[appTooltip]',
  host: {
    '(mouseenter)': '_show()',
    '(mouseleave)': '_hide()',
    '(click)': '_hide()',
  },
})
export class TooltipDirective implements OnDestroy {
  private readonly _element: ElementRef<HTMLElement> = inject(ElementRef<HTMLElement>);
  private readonly _renderer: Renderer2 = inject(Renderer2);
  private _tooltip: HTMLElement | null = null;

  public readonly tooltipText: InputSignal<string> = input('', {alias: 'appTooltip'});

  protected _show(): void {
    if (!this.tooltipText()) return;

    this._tooltip = this._renderer.createElement('span');
    this._renderer.appendChild(this._tooltip, this._renderer.createText(this.tooltipText()));
    this._renderer.addClass(this._tooltip, 'tooltip');
    this._renderer.appendChild(document.body, this._tooltip);

    const rect: DOMRect = this._element.nativeElement.getBoundingClientRect();
    this._renderer.setStyle(this._tooltip, 'top', `${rect.bottom + 17}px`);
    this._renderer.setStyle(this._tooltip, 'left', `${rect.left + rect.width / 2 - 153}px`);
  }

  protected _hide(): void {
    if (this._tooltip) {
      this._renderer.removeChild(document.body, this._tooltip);
      this._tooltip = null;
    }
  }

  public ngOnDestroy(): void {
    this._hide();
  }
}
