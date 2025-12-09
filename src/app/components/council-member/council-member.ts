import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Bot, Cpu, Zap, Sparkles, Brain, Code } from 'lucide-angular';
import { Model, ChatResponse } from '../../services/llm';

@Component({
  selector: 'app-council-member',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './council-member.html',
  styles: []
})
export class CouncilMember {
  @Input() model!: Model;
  @Input() response: ChatResponse | undefined;
  @Input() isThinking = false;

  get icon() {
    switch (this.model.icon) {
      case 'brain': return Brain;
      case 'zap': return Zap;
      case 'cpu': return Cpu;
      case 'sparkles': return Sparkles;
      case 'code': return Code;
      default: return Bot;
    }
  }

  get status() {
    if (this.response) return 'Finished';
    if (this.isThinking) return 'Thinking...';
    return 'Idle';
  }
}
