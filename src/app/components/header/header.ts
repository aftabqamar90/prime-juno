import { Component, Output, EventEmitter } from '@angular/core';
import { LucideAngularModule, Layers, Settings } from 'lucide-angular';
import { ThemeSwitcherComponent } from '../theme-switcher/theme-switcher.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule, ThemeSwitcherComponent],
  templateUrl: './header.html',
  styles: []
})
export class Header {
  @Output() openSettings = new EventEmitter<void>();
  readonly Layers = Layers;
  readonly Settings = Settings;
}
