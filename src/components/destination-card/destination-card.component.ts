import { Component, input } from '@angular/core';
import { Destination } from '../../app.component'; // Import the Destination interface
import { RouterLink } from '@angular/router';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-destination-card',
  standalone: true,
  imports: [CommonModule, RouterLink, NgOptimizedImage],
  templateUrl: './destination-card.component.html',
})
export class DestinationCardComponent {
  destination = input.required<Destination>();
}
