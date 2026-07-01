import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="page-shell">
      <h1>Register</h1>
      <p>This page is coming soon.</p>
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
export class RegisterComponent {}
