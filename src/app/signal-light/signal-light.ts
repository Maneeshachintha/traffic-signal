import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signal-light',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './signal-light.html',
  styleUrls: ['./signal-light.scss']
})
export class SignalLightComponent {
  @Input() color: 'red' | 'yellow' | 'green' = 'red';
  @Input() active = false;
}
