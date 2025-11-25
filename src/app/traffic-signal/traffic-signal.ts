import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SignalLightComponent } from '../signal-light/signal-light';

@Component({
  selector: 'app-traffic-signal',
  standalone: true,
  imports: [CommonModule, SignalLightComponent],
  templateUrl: './traffic-signal.html',
  styleUrls: ['./traffic-signal.scss']
})
export class TrafficSignalComponent {

  colors: ('red' | 'yellow' | 'green')[] = ['red', 'yellow', 'green'];
  currentIndex = 0;
  autoMode = false;
  intervalId: any = null;

  get currentColor() {
    return this.colors[this.currentIndex];
  }

  // Manual next light
  nextLight() {
    this.currentIndex = (this.currentIndex + 1) % this.colors.length;
  }

  // Auto start/stop
  toggleAuto() {
  this.autoMode = !this.autoMode;

  if (this.autoMode) {
    this.intervalId = setInterval(() => this.nextLight(), 1500);
  } else {
    clearInterval(this.intervalId);
    this.intervalId = null;
  }
}

}
