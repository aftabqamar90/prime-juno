import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, X, Key, ExternalLink } from 'lucide-angular';

@Component({
  selector: 'app-api-key-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './api-key-modal.html',
  styles: []
})
export class ApiKeyModal {
  @Input() currentKey = '';
  @Output() close = new EventEmitter<void>();
  @Output() saveKey = new EventEmitter<string>();

  keyInput = '';

  readonly X = X;
  readonly Key = Key;
  readonly ExternalLink = ExternalLink;

  ngOnInit() {
    this.keyInput = this.currentKey;
  }

  save() {
    this.saveKey.emit(this.keyInput);
    this.close.emit();
  }
}
