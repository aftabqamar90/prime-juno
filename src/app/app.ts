import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from './components/header/header';
import { QueryInput } from './components/query-input/query-input';
import { CouncilMember } from './components/council-member/council-member';
import { SynthesisView } from './components/synthesis-view/synthesis-view';
import { ApiKeyModal } from './components/api-key-modal/api-key-modal';
import { LlmService, ChatResponse, Model, PeerRanking } from './services/llm';

import { RankingMatrixComponent } from './components/ranking-matrix/ranking-matrix.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    Header,
    QueryInput,
    CouncilMember,
    SynthesisView,
    ApiKeyModal,
    RankingMatrixComponent
  ],
  templateUrl: './app.html',
  styleUrls: []
})
export class App {
  llmService = inject(LlmService);
  cdr = inject(ChangeDetectorRef);

  // State
  query = '';
  isThinking = false;
  currentPhase: 'idle' | 'answering' | 'ranking' | 'synthesizing' = 'idle';
  responses: ChatResponse[] = [];
  rankings: PeerRanking[] = [];
  synthesis = '';
  showKeyModal = false;

  get models() {
    return this.llmService.models();
  }

  get hasApiKey() {
    return !!this.llmService.apiKey();
  }

  async handleQuery(userQuery: string) {
    this.query = userQuery;
    this.isThinking = true;
    this.currentPhase = 'answering';
    this.responses = []; // Reset responses
    this.rankings = []; // Reset rankings
    this.synthesis = '';

    // Force detecting changes to show loading state immediately
    this.cdr.detectChanges();

    try {
      // PHASE 1: Individual Answers
      const answerPromises = this.models.map(async (model) => {
        try {
          const resp = await this.llmService.generateResponse(model, userQuery);
          this.responses = [...this.responses, resp];
          this.cdr.detectChanges();
        } catch (e) {
          console.error('Unexpected error in model generation', e);
        }
      });

      await Promise.all(answerPromises);

      // PHASE 2: Peer Review & Ranking
      this.currentPhase = 'ranking';
      this.cdr.detectChanges();

      const rankingPromises = this.models.map(async (judge) => {
        try {
          const ranking = await this.llmService.rankResponses(this.responses, judge, userQuery);
          this.rankings = [...this.rankings, ranking];
          this.cdr.detectChanges();
        } catch (e) {
          console.error('Unexpected error in ranking', e);
        }
      });

      await Promise.all(rankingPromises);


      // PHASE 3: Synthesis
      this.currentPhase = 'synthesizing';
      this.cdr.detectChanges();

      this.synthesis = await this.llmService.synthesize(this.responses, this.rankings, userQuery);
    } catch (error) {
      console.error('Error in handleQuery:', error);
      this.synthesis = 'An unexpected error occurred during the council session.';
    } finally {
      this.isThinking = false;
      this.currentPhase = 'idle';
      this.cdr.detectChanges();
    }
  }

  getResponse(modelId: string): ChatResponse | undefined {
    return this.responses.find(r => r.modelId === modelId);
  }

  openKeyModal() {
    this.showKeyModal = true;
  }

  closeKeyModal() {
    this.showKeyModal = false;
  }
}
