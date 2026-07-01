import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Game } from '../../models/game';

@Component({
  selector: 'app-game-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="game-card">
      <div class="game-card__image" *ngIf="game?.image">
        <img [src]="game.image" [alt]="game.title" />
      </div>
      <div class="game-card__content">
        <h3>{{ game?.title }}</h3>
        <p class="game-card__price">₹{{ game?.price }}</p>
        <p class="game-card__rating">★★★★★ {{ game?.rating }}</p>
        <p class="game-card__description">{{ game?.description }}</p>
        <button class="game-card__button" (click)="onBuy()">Buy Now</button>
      </div>
    </article>
  `,
  styles: [
    `
      .game-card {
        background: #ffffff;
        border-radius: 1rem;
        overflow: hidden;
        box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08);
        display: flex;
        flex-direction: column;
      }

      .game-card__image img {
        width: 100%;
        height: auto;
        display: block;
      }

      .game-card__content {
        padding: 1.5rem;
      }

      .game-card__content h3 {
        margin: 0 0 0.5rem;
        color: #111827;
      }

      .game-card__price {
        margin: 0;
        color: #111827;
        font-weight: 700;
      }

      .game-card__rating {
        margin: 0.75rem 0;
        color: #f59e0b;
      }

      .game-card__description {
        color: #4b5563;
        margin-bottom: 1.25rem;
      }

      .game-card__button {
        width: 100%;
        padding: 0.95rem 1rem;
        border: none;
        border-radius: 0.75rem;
        background: #2563eb;
        color: white;
        font-weight: 700;
        cursor: pointer;
      }

      .game-card__button:hover {
        background: #1d4ed8;
      }
    `
  ]
})
export class GameCardComponent {
  @Input() game: Game | null = null;
  @Output() buy = new EventEmitter<Game>();

  onBuy(): void {
    if (this.game) {
      this.buy.emit(this.game);
    }
  }
}
