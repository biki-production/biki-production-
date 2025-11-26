
import { Component, inject, computed } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { AppComponent } from '../../app.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tigrigna-video-list',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, FormsModule],
  templateUrl: './tigrigna-video-list.component.html',
})
export class TigrignaVideoListComponent {
  appComponent = inject(AppComponent);

  tigrignaVideos = computed(() => {
    const query = this.appComponent.searchQuery().toLowerCase();
    let videos = this.appComponent.videos().filter(v => v.language === 'Tigrigna');

    if (query) {
      videos = videos.filter(v => 
        v.title.toLowerCase().includes(query) || 
        v.description.toLowerCase().includes(query) ||
        v.category.toLowerCase().includes(query)
      );
    }
    
    return videos;
  });
}
