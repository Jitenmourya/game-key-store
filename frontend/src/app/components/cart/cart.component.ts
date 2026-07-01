import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-shell">
      <h1>Cart</h1>
      <p>Your selected games will appear here.</p>
    </section>
  `,
  styles: [
    `
      .page-shell {
        padding: 2rem 1rem;
        max-width: 700px;
        margin: 0 auto;
        color: #111827;
      }
    `
  ]
})
export class CartComponent {}
