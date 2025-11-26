
import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { PostCardComponent } from '../../components/post-card/post-card.component';
import { AppComponent } from '../../app.component'; // Import AppComponent to access global signals
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser'; // Import DomSanitizer and SafeResourceUrl
import { VideoPlayerComponent } from '../../components/video-player/video-player.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, NgOptimizedImage, PostCardComponent, VideoPlayerComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  appComponent = inject(AppComponent); // Inject AppComponent to access shared data
  private sanitizer = inject(DomSanitizer); // Inject DomSanitizer

  // Filtered Latest Posts based on Search
  latestPosts = computed(() => {
    const query = this.appComponent.searchQuery().toLowerCase();
    let posts = this.appComponent.posts();
    
    if (query) {
      posts = posts.filter(post => 
        post.title.toLowerCase().includes(query) || 
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    return posts;
  });

  featuredVideo = computed(() => this.appComponent.filteredVideos()[0]); // Updated to use filteredVideos

  // Filtered Regional Podcasts based on Search
  regionalPodcasts = computed(() => {
    const query = this.appComponent.searchQuery().toLowerCase();
    let podcasts = this.appComponent.regionalPodcasts();

    if (query) {
      podcasts = podcasts.filter(podcast => 
        podcast.title.toLowerCase().includes(query) || 
        podcast.country.toLowerCase().includes(query) ||
        podcast.topic.toLowerCase().includes(query)
      );
    }
    return podcasts;
  });
}
