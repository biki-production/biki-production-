
import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostCardComponent } from '../../components/post-card/post-card.component';
import { AppComponent, Post } from '../../app.component'; // Import AppComponent and Post interface
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Import FormsModule for ngModel

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [CommonModule, PostCardComponent, FormsModule], // Add FormsModule here
  templateUrl: './blog-list.component.html',
})
export class BlogListComponent implements OnInit {
  appComponent = inject(AppComponent); // Inject AppComponent to access shared data
  private route = inject(ActivatedRoute);

  // Filter Signals
  selectedCategory = signal<Post['category'] | 'All'>('All');
  selectedLanguage = signal<Post['language'] | 'All'>('All');

  // Filter Options
  categories: (Post['category'] | 'All')[] = ['All', 'Politics', 'Culture', 'History', 'Opinion']; // Removed Destinations
  languages: (Post['language'] | 'All')[] = ['All', 'English', 'Tigrigna'];

  filteredPosts = computed(() => {
    const category = this.selectedCategory();
    const language = this.selectedLanguage();
    const query = this.appComponent.searchQuery().toLowerCase();
    
    // Start with all published posts (removed previous hardcoded English filter)
    let posts = this.appComponent.posts().filter(p => p.status === 'published');

    // Filter by Language
    if (language !== 'All') {
      posts = posts.filter(post => post.language === language);
    }

    // Filter by Category
    if (category !== 'All') {
      posts = posts.filter(post => post.category === category);
    }

    // Filter by Search Query (Title, Excerpt, Tags)
    if (query) {
      posts = posts.filter(post => 
        post.title.toLowerCase().includes(query) || 
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    return posts;
  });

  ngOnInit(): void {
    // Read category from query params on init
    this.route.queryParams.subscribe(params => {
      if (params['category'] && this.categories.includes(params['category'])) {
        this.selectedCategory.set(params['category']);
      } else {
        this.selectedCategory.set('All');
      }
    });
  }

  onCategoryChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedCategory.set(select.value as Post['category'] | 'All');
  }

  onLanguageChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedLanguage.set(select.value as Post['language'] | 'All');
  }
}
