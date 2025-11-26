import { Component, inject } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { TeamMemberComponent } from '../../components/team-member/team-member.component';
import { AppComponent } from '../../app.component'; // Import AppComponent to access global signals

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, TeamMemberComponent],
  templateUrl: './about.component.html',
})
export class AboutComponent {
  appComponent = inject(AppComponent); // Inject AppComponent to access shared data

  teamMembers = this.appComponent.teamMembers;
}
