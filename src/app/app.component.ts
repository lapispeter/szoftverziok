import { Component } from '@angular/core';
import { SzoftverzioComponent } from './szoftverzio/szoftverzio.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SzoftverzioComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'szoftverziok';
}
