import {Component, model} from '@angular/core';

@Component({
    selector: 'app-color-picker',
    templateUrl: "./color-picker.html"
})
export class ColorPicker {
    readonly color = model.required<string>();
}
