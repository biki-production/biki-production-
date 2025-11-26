
import { Component, signal, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import FormsModule
import { AppComponent } from '../../app.component'; // Import AppComponent

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, NgOptimizedImage, FormsModule],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  appComponent = inject(AppComponent); // Inject AppComponent to access global search state
  isMenuOpen = signal(false);
  
  // Language State
  languages = ['English', 'Tigrigna', 'Français', 'Deutsch'];
  currentLanguage = signal('English');
  isLangMenuOpen = signal(false);

  // Video Category Options
  videoCategories = ['All', 'Politics', 'Culture', 'History', 'Opinion'];

  toggleMenu(): void {
    this.isMenuOpen.update(value => !value);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  toggleLangMenu(): void {
    this.isLangMenuOpen.update(value => !value);
  }

  setLanguage(lang: string): void {
    this.currentLanguage.set(lang);
    this.isLangMenuOpen.set(false);
    this.closeMenu(); // Close mobile menu if open
    // Here you would typically trigger your translation service
    // For this demo, it updates the UI state.
  }
}
