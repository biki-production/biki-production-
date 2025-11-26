
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { BlogListComponent } from './pages/blog-list/blog-list.component';
import { BlogDetailComponent } from './pages/blog-detail/blog-detail.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { TigrignaBlogListComponent } from './pages/tigrigna-blog-list/tigrigna-blog-list.component';
import { TigrignaBlogDetailComponent } from './pages/tigrigna-blog-detail/tigrigna-blog-detail.component';
import { SupportComponent } from './pages/support/support.component';
import { TigrignaVideoListComponent } from './pages/tigrigna-video-list/tigrigna-video-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'services', component: ServicesComponent },
  { path: 'blog', component: BlogListComponent },
  { path: 'blog/:slug', component: BlogDetailComponent },
  { path: 'blog/tigrigna', component: TigrignaBlogListComponent },
  { path: 'blog/tigrigna/:slug', component: TigrignaBlogDetailComponent },
  { path: 'videos/tigrigna', component: TigrignaVideoListComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'support', component: SupportComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: '**', redirectTo: 'home' },
];
