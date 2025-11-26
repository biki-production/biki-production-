
import { Component, signal, inject, computed } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppComponent, Post, Video, SiteSettings } from '../../app.component'; // Import relevant interfaces and AppComponent
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NgOptimizedImage],
  templateUrl: './admin-dashboard.component.html',
})
export class AdminDashboardComponent {
  appComponent = inject(AppComponent);
  private router = inject(Router);

  isLoggedIn = signal(false);
  adminUsername = signal('');
  adminPassword = signal('');
  loginError = signal('');

  // Local state for admin dashboard forms
  newPost: Post = {
    id: '', title: '', slug: '', category: 'Politics', tags: [], imageUrl: '',
    excerpt: '', content: '', author: 'Admin User', date: new Date().toISOString().split('T')[0], status: 'draft',
    language: 'English' // Default language
  };
  editingPostId = signal<string | null>(null);

  newVideo: Video = {
    id: '', title: '', platform: 'YouTube', url: '', category: 'Politics', description: '', thumbnailUrl: '',
    language: 'English' // Default language
  };
  editingVideoId = signal<string | null>(null);

  // Access global data via AppComponent
  posts = this.appComponent.posts;
  videos = this.appComponent.videos;
  siteSettings = this.appComponent.siteSettings;

  // Overview stats
  totalPosts = computed(() => this.posts().length);
  publishedPosts = computed(() => this.posts().filter(p => p.status === 'published').length);
  draftPosts = computed(() => this.posts().filter(p => p.status === 'draft').length);
  totalVideos = computed(() => this.videos().length);

  // Categories for dropdowns
  postCategories: Post['category'][] = ['Politics', 'Culture', 'History', 'Opinion']; // Removed Destinations
  videoPlatforms = ['YouTube', 'Vimeo', 'Other'];
  layoutOptions: SiteSettings['layoutOption'][] = ['boxed', 'full-width'];
  fontOptions = ['Montserrat', 'Open Sans', 'Roboto', 'Lato', 'Inter']; // Example font options
  languageOptions: Post['language'][] = ['English', 'Tigrigna']; // Language options for content

  // --- Login/Logout ---
  login(): void {
    if (this.adminUsername() === 'admin' && this.adminPassword() === 'password') { // Mock credentials
      this.isLoggedIn.set(true);
      this.loginError.set('');
    } else {
      this.loginError.set('Invalid username or password.');
    }
  }

  logout(): void {
    this.isLoggedIn.set(false);
    this.adminUsername.set('');
    this.adminPassword.set('');
    this.router.navigate(['/home']);
  }

  // --- Post Management ---
  createPost(): void {
    const id = `post-${Date.now()}`;
    const newPostWithId = { ...this.newPost, id: id, slug: this.generateSlug(this.newPost.title) };
    this.posts.update(currentPosts => [...currentPosts, newPostWithId]);
    this.resetNewPostForm();
    alert('Post created!');
  }

  editPost(post: Post): void {
    this.newPost = { ...post }; // Populate form with post data
    this.editingPostId.set(post.id);
  }

  updatePost(): void {
    const postId = this.editingPostId();
    if (!postId) return;

    this.posts.update(currentPosts =>
      currentPosts.map(p =>
        p.id === postId
          ? { ...this.newPost, slug: this.generateSlug(this.newPost.title) }
          : p
      )
    );
    this.resetNewPostForm();
    this.editingPostId.set(null);
    alert('Post updated!');
  }

  deletePost(id: string): void {
    if (confirm('Are you sure you want to delete this post?')) {
      this.posts.update(currentPosts => currentPosts.filter(p => p.id !== id));
      alert('Post deleted!');
    }
  }

  resetNewPostForm(): void {
    this.newPost = {
      id: '', title: '', slug: '', category: 'Politics', tags: [], imageUrl: '',
      excerpt: '', content: '', author: 'Admin User', date: new Date().toISOString().split('T')[0], status: 'draft',
      language: 'English'
    };
    this.editingPostId.set(null);
  }

  // --- Video Management ---
  createVideo(): void {
    const id = `video-${Date.now()}`;
    // Ensure we have a thumbnail
    const thumb = this.newVideo.thumbnailUrl || `https://picsum.photos/300/180?random=${id}`;
    
    const newVideoWithId = { ...this.newVideo, id: id, thumbnailUrl: thumb };
    this.videos.update(currentVideos => [...currentVideos, newVideoWithId]);
    this.resetNewVideoForm();
    alert('Video created!');
  }

  editVideo(video: Video): void {
    this.newVideo = { ...video };
    this.editingVideoId.set(video.id);
  }

  updateVideo(): void {
    const videoId = this.editingVideoId();
    if (!videoId) return;

    this.videos.update(currentVideos =>
      currentVideos.map(v => (v.id === videoId ? { ...this.newVideo } : v))
    );
    this.resetNewVideoForm();
    this.editingVideoId.set(null);
    alert('Video updated!');
  }

  deleteVideo(id: string): void {
    if (confirm('Are you sure you want to delete this video?')) {
      this.videos.update(currentVideos => currentVideos.filter(v => v.id !== id));
      alert('Video deleted!');
    }
  }

  resetNewVideoForm(): void {
    this.newVideo = {
      id: '', title: '', platform: 'YouTube', url: '', category: 'Politics', description: '', thumbnailUrl: '',
      language: 'English'
    };
    this.editingVideoId.set(null);
  }

  // --- Site Customization ---
  updateSiteSettings(): void {
    this.appComponent.siteSettings.set({ ...this.siteSettings() });
    alert('Site settings updated!');
  }

  // --- Utility ---
  generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '') // Remove non-alphanumeric chars
      .replace(/\s+/g, '-')       // Replace spaces with -
      .replace(/-+/g, '-')        // Replace multiple - with single -
      .trim();
  }

  parseTags(tagsString: string): string[] {
    return tagsString.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
  }

  tagsToString(tags: string[]): string {
    return tags.join(', ');
  }
}
