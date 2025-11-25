import { Component } from '@angular/core';
import { TrafficSignalComponent } from './traffic-signal/traffic-signal';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TrafficSignalComponent],
  templateUrl: './app.html',
})
export class AppComponent {}
