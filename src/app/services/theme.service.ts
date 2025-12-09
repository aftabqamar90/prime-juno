import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'default' | 'light' | 'midnight' | 'forest' | 'sunset' | 'neon';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {
    readonly currentTheme = signal<Theme>('default');

    constructor() {
        // Load saved theme from local storage
        const savedTheme = localStorage.getItem('theme') as Theme;
        if (savedTheme) {
            this.currentTheme.set(savedTheme);
        }

        // Effect to apply theme to document and save to local storage
        effect(() => {
            const theme = this.currentTheme();
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
        });
    }

    setTheme(theme: Theme) {
        this.currentTheme.set(theme);
    }

    get availableThemes(): { id: Theme, name: string }[] {
        return [
            { id: 'default', name: 'Dark' },
            { id: 'light', name: 'Light' },
            { id: 'midnight', name: 'Midnight' },
            { id: 'forest', name: 'Forest' },
            { id: 'sunset', name: 'Sunset' },
            { id: 'neon', name: 'Neon' },
        ];
    }
}
