import { Component, input } from '@angular/core';
import { TeamMember } from '../../app.component'; // Import the TeamMember interface
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-team-member',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './team-member.component.html',
})
export class TeamMemberComponent {
  member = input.required<TeamMember>();
}
