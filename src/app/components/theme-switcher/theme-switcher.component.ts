import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Theme, ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-theme-switcher',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative inline-block text-left">
      <button (click)="toggleDropdown()" 
        class="flex items-center gap-2 p-2 rounded-lg hover:bg-white/5 border border-transparent hover:border-glass transition-all text-secondary hover:text-accent-primary group">
        <span class="text-sm font-medium hidden md:block">{{ currentThemeName }}</span>
        <div [class.bg-accent-primary]="isOpen" [class.bg-secondary]="!isOpen" class="w-2 h-2 rounded-full"></div>
      </button>

      <!-- Dropdown Menu -->
      <div *ngIf="isOpen" 
        class="absolute right-0 mt-2 w-56 glass-panel rounded-xl shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden">
        
        <div class="p-2 grid grid-cols-1 gap-1">
            <button *ngFor="let theme of themeService.availableThemes"
                    (click)="setTheme(theme.id)"
                    class="w-full text-left px-3 py-2 text-sm rounded-lg transition-all duration-200 flex items-center justify-between group"
                    [class.bg-white-5]="themeService.currentTheme() === theme.id"
                    [class.text-accent-primary]="themeService.currentTheme() === theme.id"
                    [class.text-secondary]="themeService.currentTheme() !== theme.id"
                    [class.hover:bg-white-10]="themeService.currentTheme() !== theme.id">
                <span>{{ theme.name }}</span>
                <span *ngIf="themeService.currentTheme() === theme.id" class="w-1.5 h-1.5 rounded-full bg-accent-primary"></span>
            </button>
        </div>
      </div>
      
      <!-- Backdrop to close -->
      <div *ngIf="isOpen" (click)="isOpen = false" class="fixed inset-0 z-40" style="cursor: default;"></div>
    </div>
  `,
  styles: [`
    .bg-white-5 { background-color: rgba(255, 255, 255, 0.05); }
    .bg-white-10 { background-color: rgba(255, 255, 255, 0.1); }
    :host { display: block; }
  `]
})
export class ThemeSwitcherComponent {
  isOpen = false;

  constructor(public themeService: ThemeService) { }

  get currentThemeName() {
    return this.themeService.availableThemes.find(t => t.id === this.themeService.currentTheme())?.name;
  }

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  setTheme(theme: Theme) {
    this.themeService.setTheme(theme);
    this.isOpen = false;
  }
}
