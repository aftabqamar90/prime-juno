import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PeerRanking, Model, LlmService } from '../../services/llm';
import { LucideAngularModule, Trophy, ArrowRight } from 'lucide-angular';

@Component({
    selector: 'app-ranking-matrix',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <div class="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-semibold text-primary flex items-center gap-2">
          <lucide-icon [name]="Trophy" class="w-5 h-5 text-accent-primary"></lucide-icon>
          Phase 2: Peer Review Matrix
        </h2>
        <span class="text-xs text-secondary px-3 py-1 rounded-full bg-glass-input border border-glass">
            Cross-Model Evaluation
        </span>
      </div>

      <!-- Grid Layout -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">
        <div *ngFor="let ranking of rankings" class="glass-panel p-5 rounded-2xl border border-glass bg-secondary/10 hover:bg-secondary/20 transition-all duration-300">
            
            <!-- Judge Header -->
            <div class="flex items-center gap-3 mb-4 pb-3 border-b border-glass">
                <div class="p-2 rounded-lg bg-glass-input border border-glass/50 shadow-sm">
                   <!-- Icon placeholder or initials could go here -->
                   <div class="w-4 h-4 bg-accent-primary/20 rounded-full flex items-center justify-center">
                        <div class="w-2 h-2 bg-accent-primary rounded-full animate-pulse"></div>
                   </div>
                </div>
                <div>
                    <div class="text-[10px] text-secondary uppercase tracking-wider font-semibold">Judge</div>
                    <div class="text-sm font-bold text-primary">{{ getModelName(ranking.judgeModelId) }}</div>
                </div>
            </div>

            <!-- Ranked List inside Card -->
            <div class="space-y-3">
                <div *ngFor="let item of ranking.rankings" 
                     class="group relative rounded-xl p-3 border transition-all duration-300"
                     [ngClass]="{
                        'bg-accent-primary/5 border-accent-primary/30 shadow-[0_0_15px_-5px_var(--accent-primary)]': item.rank === 1,
                        'bg-glass-input/30 border-transparent hover:border-glass-border': item.rank !== 1
                     }">
                    
                    <div class="flex items-start gap-3">
                        <!-- Rank Badge -->
                        <div class="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ring-1 transition-colors"
                             [ngClass]="{
                                'bg-accent-primary text-secondary ring-accent-primary shadow-lg shadow-accent-primary/20': item.rank === 1,
                                'bg-secondary/30 text-secondary ring-white/10': item.rank !== 1
                             }">
                            {{ item.rank }}
                        </div>

                        <div class="flex-1 min-w-0">
                             <div class="flex items-center justify-between mb-1">
                                <span class="font-bold text-sm" 
                                      [ngClass]="item.rank === 1 ? 'text-primary' : 'text-slate-300'">
                                    {{ getModelName(item.modelId) }}
                                </span>
                                <lucide-icon *ngIf="item.rank === 1" [name]="Trophy" class="w-3 h-3 text-accent-primary"></lucide-icon>
                             </div>
                             
                             <p class="text-xs leading-relaxed break-words whitespace-normal"
                                [ngClass]="item.rank === 1 ? 'text-slate-300' : 'text-slate-400'">
                                {{ item.reasoning }}
                             </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  `,
    styles: []
})
export class RankingMatrixComponent {
    @Input() rankings: PeerRanking[] = [];
    llmService = inject(LlmService);
    readonly Trophy = Trophy;
    readonly ArrowRight = ArrowRight;

    getModelName(id: string): string {
        return this.llmService.models().find(m => m.id === id)?.name || id;
    }
}
