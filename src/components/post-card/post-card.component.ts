import { Component, input } from '@angular/core';
import { Post } from '../../app.component'; // Import the Post interface
import { RouterLink } from '@angular/router';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-post-card',
  standalone: true,
  imports: [CommonModule, RouterLink, NgOptimizedImage],
  templateUrl: './post-card.component.html',
})
export class PostCardComponent {
  post = input.required<Post>();
}
