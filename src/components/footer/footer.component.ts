import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import FormsModule

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule], // Add FormsModule here
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  currentYear = signal(new Date().getFullYear());
  newsletterEmail = signal('');

  subscribeNewsletter(): void {
    if (this.newsletterEmail().trim()) {
      alert(`Subscribed with: ${this.newsletterEmail()}`);
      this.newsletterEmail.set('');
    } else {
      alert('Please enter a valid email address.');
    }
  }
}