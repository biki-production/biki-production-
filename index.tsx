import '@angular/compiler';
import { bootstrapApplication, provideProtractorTestingSupport } from '@angular/platform-browser';
import { provideRouter } from '@angular/router'; // Removed withHashLocation
import { provideZonelessChangeDetection } from '@angular/core';
import { AppComponent } from './src/app.component';
import { routes } from './src/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideProtractorTestingSupport(),
    provideRouter(routes), // Use default PathLocationStrategy for clean URLs
    provideZonelessChangeDetection(), // Enable Zoneless change detection
  ],
}).catch((err) => console.error(err));

// AI Studio always uses an `index.tsx` file for all project types.