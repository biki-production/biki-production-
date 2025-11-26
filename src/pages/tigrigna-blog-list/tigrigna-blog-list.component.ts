
import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostCardComponent } from '../../components/post-card/post-card.component';
import { AppComponent, Post } from '../../app.component'; // Import AppComponent and Post interface
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Import FormsModule

@Component({
  selector: 'app-tigrigna-blog-list',
  standalone: true,
  imports: [CommonModule, PostCardComponent, FormsModule],
  templateUrl: './tigrigna-blog-list.component.html',
})
export class TigrignaBlogListComponent implements OnInit {
  appComponent = inject(AppComponent);
  private route = inject(ActivatedRoute);

  allTigrignaPosts = computed(() => {
    const query = this.appComponent.searchQuery().toLowerCase();
    let posts = this.appComponent.posts().filter(post => post.status === 'published' && post.language === 'Tigrigna');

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
    // No specific query params to handle for language here, as it's a dedicated page.
  }
}
