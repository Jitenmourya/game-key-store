import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="footer">
      <p>© 2026 GameKey Store</p>
    </footer>
  `,
  styles: [
    `
      .footer {
        padding: 1rem 1.5rem;
        text-align: center;
        background: #f3f4f6;
        color: #6b7280;
        font-size: 0.95rem;
      }
    `
  ]
})
export class FooterComponent {}
