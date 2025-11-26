import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { PostCardComponent } from '../../components/post-card/post-card.component';
import { AppComponent, Post } from '../../app.component';

@Component({
  selector: 'app-tigrigna-blog-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, NgOptimizedImage, PostCardComponent],
  templateUrl: './tigrigna-blog-detail.component.html',
})
export class TigrignaBlogDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);
  appComponent = inject(AppComponent);

  post = signal<Post | undefined>(undefined);
  sanitizedContent = signal<SafeHtml | undefined>(undefined);
  relatedPosts = signal<Post[]>([]);

  // Filter for Tigrigna posts for this specific blog
  allPublishedTigrignaPosts = computed(() =>
    this.appComponent.posts().filter(p => p.status === 'published' && p.language === 'Tigrigna')
  );

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        this.loadPost(slug);
      }
    });
  }

  loadPost(slug: string): void {
    const foundPost = this.allPublishedTigrignaPosts().find(p => p.slug === slug);
    this.post.set(foundPost);
    if (foundPost) {
      this.sanitizedContent.set(this.sanitizer.bypassSecurityTrustHtml(foundPost.content));
      this.loadRelatedPosts(foundPost);
    } else {
      this.sanitizedContent.set(undefined);
      this.relatedPosts.set([]);
    }
  }

  loadRelatedPosts(currentPost: Post): void {
    const related = this.allPublishedTigrignaPosts()
      .filter(p => p.id !== currentPost.id && p.category === currentPost.category && p.language === currentPost.language)
      .slice(0, 3); // Get up to 3 related posts
    this.relatedPosts.set(related);
  }

  // Helper to construct share URLs (adjusted for Tigrigna context)
  getShareUrl(platform: string): string {
    const post = this.post();
    if (!post) return '';

    const postUrl = encodeURIComponent(window.location.href);
    const postTitle = encodeURIComponent(post.title); // Use Tigrigna title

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