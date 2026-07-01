import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="hero">
      <div class="hero__copy">
        <p class="hero__eyebrow">Welcome to GameKey Store</p>
        <h1>Buy Games at the Best Prices</h1>
        <p>Find top PC titles, add them to your cart, and checkout securely.</p>
        <a routerLink="/games" class="hero__button">Explore Games</a>
      </div>
      <div class="hero__cards">
        <div class="hero__card">🔥 Cyberpunk 2077</div>
        <div class="hero__card">🚀 GTA V</div>
        <div class="hero__card">⚽ FIFA 25</div>
      </div>
    </section>
  `,
  styles: [
    `
      .hero {
        padding: 4rem 1rem;
        display: grid;
        gap: 2rem;
        max-width: 1120px;
        margin: 0 auto;
      }

      .hero__copy {
        text-align: center;
        max-width: 700px;
        margin: 0 auto;
      }

      .hero__eyebrow {
        color: #f59e0b;
        letter-spacing: 0.25rem;
        text-transform: uppercase;
        font-size: 0.85rem;
        margin-bottom: 1rem;
      }

      .hero h1 {
        font-size: clamp(2rem, 3.5vw, 3.5rem);
        margin: 0;
        color: #111827;
      }

      .hero p {
        color: #4b5563;
        font-size: 1.05rem;
        line-height: 1.8;
        margin: 1.5rem 0;
      }

      .hero__button {
        display: inline-block;
        padding: 1rem 2rem;
        background: #2563eb;
        color: white;
        border-radius: 9999px;
        font-weight: 700;
      }

      .hero__button:hover {
        background: #1d4ed8;
      }

      .hero__cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 1rem;
      }

      .hero__card {
        padding: 1.5rem;
        border-radius: 1rem;
        background: white;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
        font-weight: 600;
        color: #111827;
      }
    `
  ]
})
export class HomeComponent {}
