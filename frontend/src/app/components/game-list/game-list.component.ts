import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { GameCardComponent } from '../game-card/game-card.component';
import { CartService } from '../../services/cart.service';
import { GameService } from '../../services/game.service';
import { Game } from '../../models/game';

@Component({
  selector: 'app-game-list',
  standalone: true,
  imports: [CommonModule, GameCardComponent],
  template: `
    <section class="page-shell">
      <header class="page-header">
        <div>
          <p class="eyebrow">Top titles</p>
          <h1>Available Games</h1>
        </div>
        <p class="page-description">Browse our curated selection of the best game deals today.</p>
      </header>

      <div class="game-grid">
        <app-game-card
          *ngFor="let game of games"
          [game]="game"
          (buy)="addToCart($event)"
        ></app-game-card>
      </div>
    </section>
  `,
  styles: [
    `
      .page-shell {
        padding: 2rem 1rem;
        max-width: 1200px;
        margin: 0 auto;
      }

      .page-header {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-bottom: 1.5rem;
      }

      .eyebrow {
        margin: 0;
        text-transform: uppercase;
        letter-spacing: 0.2rem;
        color: #2563eb;
        font-size: 0.85rem;
      }

      .page-header h1 {
        margin: 0;
        font-size: clamp(2rem, 2.5vw, 3rem);
        color: #111827;
      }

      .page-description {
        margin: 0;
        color: #4b5563;
      }

      .game-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 1.5rem;
      }
    `
  ]
})
export class GameListComponent implements OnInit {
  games: Game[] = [];

  constructor(private gameService: GameService, private cartService: CartService) {}

  ngOnInit(): void {
    this.games = this.gameService.getGames();
  }

  addToCart(game: Game): void {
    this.cartService.addToCart(game);
    window.alert(`${game.title} has been added to your cart.`);
  }
}
