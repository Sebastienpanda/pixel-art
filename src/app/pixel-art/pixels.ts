import {Component, computed, effect, HostListener, inject, signal} from '@angular/core';
import {toast} from 'ngx-sonner';
import {ColorPicker} from './components/color-picker/color-picker';
import {PixelGrid} from './components/pixel-grid/pixel-grid';
import {PixelStorageService} from './services/pixel-storage.service';
import {Toolbar} from './components/toolbar/toolbar';

@Component({
    selector: "app-pixels",
    templateUrl: "./pixels.html",
    imports: [ColorPicker, Toolbar, PixelGrid],
    host: {
        "class": "flex items-center justify-center w-full"
    }
})
export class Pixels {
    protected readonly _gridSize = signal<number>(16);
    protected readonly _pixels = computed(() =>
        Array.from({length: this._gridSize() * this._gridSize()}, (_, i) => i)
    );
    protected readonly _selectedColor = signal<string>('#000000');
    protected readonly _isDrawing = signal(false);
    protected readonly _isErasing = signal(false);
    private readonly _storage = inject(PixelStorageService);
    protected readonly _pixelColors = this._storage.pixelColors;
    protected readonly _hasPixels = computed(() => this._pixelColors().size > 0);
    private _hasDrawn = false;

    constructor() {
        effect(() => {
            if (!this._hasPixels()) {
                this._isErasing.set(false);
            }
        });
    }

    protected paint(index: number): void {
        if (this._isErasing()) {
            this._storage.removePixel(index);
        } else {
            this._storage.setPixel(index, this._selectedColor());
        }
    }

    protected startDrawing(index: number): void {
        this._isDrawing.set(true);
        this._hasDrawn = true;
        this.paint(index);
    }

    @HostListener('document:mouseup')
    @HostListener('document:touchend')
    protected stopDrawing(): void {
        if (this._isDrawing() && this._hasDrawn) {
            toast.success('Grille sauvegardée');
        }
        this._isDrawing.set(false);
        this._hasDrawn = false;
    }

    protected draw(index: number): void {
        if (this._isDrawing()) {
            this.paint(index);
        }
    }

    protected toggleEraser(): void {
        this._isErasing.update(v => !v);
    }

    protected clearGrid(): void {
        this._storage.clear();
    }
}

