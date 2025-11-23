import {Component} from '@angular/core';
import {Pixels} from './pixel-art/pixels';
import {NgxSonnerToaster} from 'ngx-sonner';

@Component({
    selector: 'app-root',
    imports: [
        Pixels,
        NgxSonnerToaster
    ],
    templateUrl: './app.html',
})
export class App {

}
