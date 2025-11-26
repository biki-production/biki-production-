import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services.component.html',
})
export class ServicesComponent {
  services = [
    {
      title: 'Video Production & Documentaries',
      description: 'From concept to final edit, we produce high-quality video content and compelling documentaries that tell impactful stories.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>',
    },
    {
      title: 'Social Media Content Strategy',
      description: 'Develop engaging content strategies tailored for YouTube, Facebook, X, Instagram, TikTok, and LinkedIn to maximize reach and impact.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.727A8 8 0 016.343 7.273L12 1.94l-5.657 5.333a8 8 0 1011.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 11V7a2 2 0 014 0v4a2 2 0 01-4 0z"></path></svg>',
    },
    {
      title: 'Political & Cultural Analysis',
      description: 'In-depth analysis and shows covering current political affairs, cultural trends, and historical insights relevant to Horn Africa.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>',
    },
    {
      title: 'Brand Collaborations & Sponsorships',
      description: 'Partner with <span class="text-red-600 font-bold">Biki</span> Production to reach a highly engaged audience interested in Horn African content through bespoke collaborations.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
    },
    {
      title: 'Journalism & Field Reporting',
      description: 'Our team conducts in-depth journalistic investigations and field reporting to uncover untold stories across the region.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v2m-7 13v-2m0 0V9m0 9h4m-4 0H5m0 0v-5m8-4h.01M17 16l2 2 2-2M17 14h6"></path></svg>',
    },
    {
      title: 'Content Licensing & Syndication',
      description: 'License our premium video and article content for your platforms, extending its reach and impact globally.',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h6a2 2 0 012 2v10a2 2 0 01-2 2h-6a2 2 0 01-2-2v-2m0 0H5a2 2 0 00-2 2v4a2 2 0 002 2h10a2 2 0 002-2v-4a2 2 0 00-2-2h-3"></path></svg>',
    },
  ];
}