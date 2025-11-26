
import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser'; // For sanitizing HTML content
import { PostCardComponent } from '../../components/post-card/post-card.component';
import { AppComponent, Post, Video } from '../../app.component'; // Import AppComponent and Post/Video interfaces

@Component({
  selector: 'app-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, NgOptimizedImage, PostCardComponent],
  templateUrl: './blog-detail.component.html',
})
export class BlogDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);
  appComponent = inject(AppComponent);

  post = signal<Post | undefined>(undefined);
  sanitizedContent = signal<SafeHtml | undefined>(undefined);
  relatedPosts = signal<Post[]>([]);
  relatedVideos = signal<Video[]>([]); // Signal for related videos

  // Filter for English posts for the main blog
  allPublishedPosts = computed(() => this.appComponent.posts().filter(p => p.status === 'published' && p.language === 'English'));

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        this.loadPost(slug);
      }
    });
  }

  loadPost(slug: string): void {
    const foundPost = this.allPublishedPosts().find(p => p.slug === slug);
    this.post.set(foundPost);
    if (foundPost) {
      this.sanitizedContent.set(this.sanitizer.bypassSecurityTrustHtml(foundPost.content));
      this.loadRelatedPosts(foundPost);
      this.loadRelatedVideos(foundPost); // Load related videos
    } else {
      this.sanitizedContent.set(undefined);
      this.relatedPosts.set([]);
      this.relatedVideos.set([]);
    }
  }

  loadRelatedPosts(currentPost: Post): void {
    // Access all posts directly to ensure we find matches even if the language context changes
    const related = this.appComponent.posts()
      .filter(p => 
        p.status === 'published' && 
        p.id !== currentPost.id && 
        p.category === currentPost.category && 
        p.language === currentPost.language
      )
      .slice(0, 3); // Get up to 3 related posts
    this.relatedPosts.set(related);
  }

  loadRelatedVideos(currentPost: Post): void {
    const videos = this.appComponent.videos();
    // Filter videos by matching category and language
    const matchingVideos = videos
      .filter(v => v.category === currentPost.category && v.language === currentPost.language)
      .slice(0, 3);
    this.relatedVideos.set(matchingVideos);
  }

  // Helper to construct share URLs
  getShareUrl(platform: string): string {
    const post = this.post();
    if (!post) return '';

    const postUrl = encodeURIComponent(window.location.href);
    const postTitle = encodeURIComponent(post.title);

    switch (platform) {
      case 'twitter':
        return `https://twitter.com/intent/tweet?url=${postUrl}&text=${postTitle}`;
      case 'facebook':
        return `https://www.facebook.com/sharer/sharer.php?u=${postUrl}`;
      case 'linkedin':
        return `https://www.linkedin.com/shareArticle?mini=true&url=${postUrl}&title=${postTitle}`;
      default:
        return '';
    }
  }
}
