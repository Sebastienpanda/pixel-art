import {Component, ElementRef, input, output, viewChild} from '@angular/core';

@Component({
    selector: 'app-pixel-grid',
    templateUrl: "./pixel-grid.html"
})
export class PixelGrid {
    readonly gridSize = input.required<number>();
    readonly pixels = input.required<number[]>();
    readonly pixelColors = input.required<Map<number, string>>();
    readonly startDrawing = output<number>();
    readonly draw = output<number>();

    private readonly _gridContainer = viewChild.required<ElementRef<HTMLDivElement>>('gridContainer');

    protected onTouchStart(event: TouchEvent): void {
        event.preventDefault();
        const index = this.getPixelIndexFromTouch(event);
        if (index !== null) {
            this.startDrawing.emit(index);
        }
    }

    protected onTouchMove(event: TouchEvent): void {
        event.preventDefault();
        const index = this.getPixelIndexFromTouch(event);
        if (index !== null) {
            this.draw.emit(index);
        }
    }

    private getPixelIndexFromTouch(event: TouchEvent): number | null {
        const touch = event.touches[0];
        if (!touch) return null;

        const container = this._gridContainer().nativeElement;
        const rect = container.getBoundingClientRect();
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;

        if (x < 0 || y < 0 || x >= rect.width || y >= rect.height) {
            return null;
        }

        const cellWidth = rect.width / this.gridSize();
        const cellHeight = rect.height / this.gridSize();
        const col = Math.floor(x / cellWidth);
        const row = Math.floor(y / cellHeight);

        return row * this.gridSize() + col;
    }
}
