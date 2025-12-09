import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Scale, CheckCircle2 } from 'lucide-angular';

@Component({
  selector: 'app-synthesis-view',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './synthesis-view.html',
  styles: []
})
export class SynthesisView {
  @Input() content = '';

  readonly Scale = Scale;
  readonly CheckCircle2 = CheckCircle2;
}
