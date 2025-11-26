import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import FormsModule for ngModel

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  // Signals for form inputs
  name = signal('');
  email = signal('');
  subject = signal('');
  message = signal('');

  submitForm(): void {
    // Basic validation
    if (!this.name() || !this.email() || !this.subject() || !this.message()) {
      alert('Please fill in all fields.');
      return;
    }

    // Simulate form submission
    console.log('Contact Form Submitted:', {
      name: this.name(),
      email: this.email(),
      subject: this.subject(),
      message: this.message(),
    });

    alert('Thank you for your message! We will get back to you soon.');

    // Clear form
    this.name.set('');
    this.email.set('');
    this.subject.set('');
    this.message.set('');
  }
}
