import { Component, Output, EventEmitter, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Send, Sparkles } from 'lucide-angular';

@Component({
  selector: 'app-query-input',
  standalone: true,
  imports: [FormsModule, LucideAngularModule],
  templateUrl: './query-input.html',
  styles: []
})
export class QueryInput {
  @Input() isThinking = false;
  @Output() querySubmitted = new EventEmitter<string>();

  query = '';
  readonly Send = Send;
  readonly Sparkles = Sparkles;

  submit() {
    if (this.query.trim() && !this.isThinking) {
      this.querySubmitted.emit(this.query);
    }
  }

  handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    }
  }
}
