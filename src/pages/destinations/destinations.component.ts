import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DestinationCardComponent } from '../../components/destination-card/destination-card.component';
import { AppComponent } from '../../app.component'; // Import AppComponent to access global signals

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, DestinationCardComponent],
  templateUrl: './destinations.component.html',
})
export class DestinationsComponent {
  appComponent = inject(AppComponent); // Inject AppComponent to access shared data

  allDestinations = this.appComponent.destinations;
  searchTerm = signal('');
  selectedRegion = signal('All');

  availableRegions = computed(() => {
    const regions = new Set<string>();
    this.allDestinations().forEach(d => regions.add(d.region));
    return ['All', ...Array.from(regions).sort()];
  });

  filteredDestinations = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const region = this.selectedRegion();

    return this.allDestinations().filter(destination => {
      const matchesSearch = destination.name.toLowerCase().includes(term) ||
                            destination.description.toLowerCase().includes(term);
      const matchesRegion = region === 'All' || destination.region === region;
      return matchesSearch && matchesRegion;
    });
  });

  onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  onRegionChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedRegion.set(select.value);
  }
}
