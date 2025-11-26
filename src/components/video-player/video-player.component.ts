
import { Component, input, signal, ViewChild, ElementRef, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

export interface VideoComment {
  id: string;
  user: string;
  text: string;
  timestamp: number;
  formattedTimestamp: string;
  date: Date;
}

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [`
    /* Custom Range Input Styling to remove default browser styles */
    input[type=range] {
      -webkit-appearance: none; /* Hides the slider so that custom slider can be made */
      width: 100%;
      background: transparent; /* Otherwise white in Chrome */
    }

    input[type=range]::-webkit-slider-thumb {
      -webkit-appearance: none;
      height: 12px;
      width: 12px;
      border-radius: 50%;
      background: #ffffff;
      cursor: pointer;
      margin-top: -4px; /* You need to specify a margin in Chrome, but in Firefox and IE it is automatic */
      box-shadow: 0 0 2px rgba(0,0,0,0.5);
    }

    /* Firefox */
    input[type=range]::-moz-range-thumb {
      height: 12px;
      width: 12px;
      border-radius: 50%;
      background: #ffffff;
      cursor: pointer;
      border: none;
      box-shadow: 0 0 2px rgba(0,0,0,0.5);
    }

    input[type=range]:focus {
      outline: none;
    }
  `],
  templateUrl: './video-player.component.html',
})
export class VideoPlayerComponent {
  videoUrl = input.required<string>();
  title = input<string>('');
  poster = input<string>('');
  captionsUrl = input<string | undefined>(undefined);

  @ViewChild('videoRef') videoElement!: ElementRef<HTMLVideoElement>;
  @ViewChild('playerContainer') playerContainer!: ElementRef<HTMLDivElement>;

  // Player State
  isPlaying = signal(false);
  isMuted = signal(false);
  volume = signal(1); // 0 to 1
  currentTime = signal(0);
  duration = signal(0);
  isFullscreen = signal(false);
  isLoading = signal(false);
  showControls = signal(true);
  isDragging = signal(false); // New state to track if user is scrubbing
  showCaptions = signal(false); // Toggle for subtitles
  
  // Comment System State
  comments = signal<VideoComment[]>([
    {
      id: 'c1',
      user: 'Biki Fan',
      text: 'This landscape is absolutely breathtaking! Love the cinematography.',
      timestamp: 5,
      formattedTimestamp: '0:05',
      date: new Date()
    }
  ]);
  newCommentText = signal('');
  
  // Format helpers
  formattedCurrentTime = computed(() => this.formatTime(this.currentTime()));
  formattedDuration = computed(() => this.formatTime(this.duration()));
  progressPercent = computed(() => {
    if (this.duration() === 0) return 0;
    return (this.currentTime() / this.duration()) * 100;
  });

  // Determine if source is native (mp4/webm) or iframe (youtube/vimeo)
  isNativeSource = computed(() => {
    const url = this.videoUrl().toLowerCase();
    return url.endsWith('.mp4') || url.endsWith('.webm') || url.endsWith('.ogg');
  });

  safeEmbedUrl = computed<SafeResourceUrl | undefined>(() => {
    if (this.isNativeSource()) return undefined;
    return this.sanitizer.bypassSecurityTrustResourceUrl(this.videoUrl());
  });

  private controlsTimeout: any;

  constructor(private sanitizer: DomSanitizer) {}

  togglePlay() {
    const video = this.videoElement.nativeElement;
    if (video.paused) {
      video.play();
      this.isPlaying.set(true);
    } else {
      video.pause();
      this.isPlaying.set(false);
    }
  }

  toggleMute() {
    const video = this.videoElement.nativeElement;
    video.muted = !video.muted;
    this.isMuted.set(video.muted);
  }

  updateVolume(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = parseFloat(input.value);
    const video = this.videoElement.nativeElement;
    
    this.volume.set(value);
    video.volume = value;
    
    if (value === 0) {
      this.isMuted.set(true);
      video.muted = true;
    } else if (this.isMuted()) {
      this.isMuted.set(false);
      video.muted = false;
    }
  }

  // Called when user grabs the slider
  onSeekStart() {
    this.isDragging.set(true);
  }

  // Called when user releases the slider
  onSeekEnd() {
    this.isDragging.set(false);
  }

  seek(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = parseFloat(input.value); // 0 to 100
    const video = this.videoElement.nativeElement;
    const time = (value / 100) * this.duration();
    
    // Update local signal immediately for UI responsiveness
    this.currentTime.set(time);
    
    // Update actual video position
    video.currentTime = time;
  }

  toggleFullscreen() {
    const container = this.playerContainer.nativeElement;
    
    if (!document.fullscreenElement) {
      container.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
      });
      this.isFullscreen.set(true);
    } else {
      document.exitFullscreen();
      this.isFullscreen.set(false);
    }
  }

  toggleCaptions() {
    this.showCaptions.update(v => !v);
    const video = this.videoElement?.nativeElement;
    if (video && video.textTracks && video.textTracks.length > 0) {
      // We assume the first track is our captions track
      video.textTracks[0].mode = this.showCaptions() ? 'showing' : 'hidden';
    }
  }

  // Generate Social Share URLs
  getShareUrl(platform: string): string {
    const url = encodeURIComponent(this.videoUrl());
    const title = encodeURIComponent(this.title());

    switch (platform) {
      case 'twitter':
        return `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
      case 'facebook':
        return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
      case 'linkedin':
        return `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${title}`;
      default:
        return '';
    }
  }
  
  // --- Comment Logic ---

  addComment() {
    if (!this.newCommentText().trim()) return;

    const timestamp = this.currentTime();
    const newComment: VideoComment = {
      id: `c-${Date.now()}`,
      user: 'Guest User', // Mock user
      text: this.newCommentText(),
      timestamp: timestamp,
      formattedTimestamp: this.formatTime(timestamp),
      date: new Date()
    };

    this.comments.update(prev => [newComment, ...prev]);
    this.newCommentText.set('');
  }

  jumpToTime(time: number) {
    if (this.isNativeSource()) {
      const video = this.videoElement.nativeElement;
      video.currentTime = time;
      this.currentTime.set(time);
      if (!this.isPlaying()) {
        video.play().catch(() => {});
        this.isPlaying.set(true);
      }
      // Scroll to top of player
      this.playerContainer.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      alert('Timestamp seeking is only available for native uploaded videos.');
    }
  }

  // Event Handlers for Video Element
  onTimeUpdate() {
    // Only update from video if user isn't currently dragging the handle
    if (!this.isDragging()) {
      this.currentTime.set(this.videoElement.nativeElement.currentTime);
    }
  }

  onLoadedMetadata() {
    this.duration.set(this.videoElement.nativeElement.duration);
    this.isLoading.set(false);
    
    // Initialize captions to hidden by default if track exists
    const video = this.videoElement.nativeElement;
    if (video.textTracks && video.textTracks.length > 0) {
      video.textTracks[0].mode = 'hidden';
    }
  }

  onWaiting() {
    this.isLoading.set(true);
  }

  onPlaying() {
    this.isLoading.set(false);
    this.isPlaying.set(true);
  }

  onEnded() {
    this.isPlaying.set(false);
    this.currentTime.set(0);
    this.showControls.set(true);
  }

  onMouseMove() {
    this.showControls.set(true);
    clearTimeout(this.controlsTimeout);
    if (this.isPlaying()) {
        this.controlsTimeout = setTimeout(() => {
            if (!this.isDragging()) { // Don't hide if dragging
               this.showControls.set(false);
            }
        }, 3000);
    }
  }

  onMouseLeave() {
      if (this.isPlaying() && !this.isDragging()) {
          this.showControls.set(false);
      }
  }

  private formatTime(seconds: number): string {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }
}
