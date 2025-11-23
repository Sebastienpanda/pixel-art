import {Injectable, signal} from '@angular/core';

const STORAGE_KEY = 'pixel-art-grid';

@Injectable({providedIn: 'root'})
export class PixelStorageService {
    private readonly _pixelColors = signal<Map<number, string>>(this.load());

    readonly pixelColors = this._pixelColors.asReadonly();

    private load(): Map<number, string> {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return new Map();
        return new Map(JSON.parse(data));
    }

    private save(): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...this._pixelColors()]));
    }

    setPixel(index: number, color: string): void {
        this._pixelColors.update(map => {
            const newMap = new Map(map);
            newMap.set(index, color);
            return newMap;
        });
        this.save();
    }

    removePixel(index: number): void {
        this._pixelColors.update(map => {
            const newMap = new Map(map);
            newMap.delete(index);
            return newMap;
        });
        this.save();
    }

    clear(): void {
        this._pixelColors.set(new Map());
        this.save();
    }

    hasPixels(): boolean {
        return this._pixelColors().size > 0;
    }
}