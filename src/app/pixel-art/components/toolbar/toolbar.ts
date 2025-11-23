import {Component, input, output} from '@angular/core';

@Component({
    selector: 'app-toolbar',
    templateUrl: "./toolbar.html"
})
export class Toolbar {
    readonly isErasing = input.required<boolean>();
    readonly hasPixels = input.required<boolean>();
    readonly toggleEraser = output<void>();
    readonly clear = output<void>();
}
