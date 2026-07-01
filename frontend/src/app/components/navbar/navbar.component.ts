import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="navbar">
      <div class="navbar__brand">
        <a routerLink="/">GameKey Store</a>
      </div>
      <nav class="navbar__nav">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
        <a routerLink="/games" routerLinkActive="active">Games</a>
        <a routerLink="/cart" routerLinkActive="active">Cart</a>
        <a routerLink="/login" routerLinkActive="active">Login</a>
        <a routerLink="/register" routerLinkActive="active">Register</a>
      </nav>
    </header>
  `,
  styles: [
    `
      .navbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        padding: 1rem 1.5rem;
        background: #111827;
        color: #ffffff;
        flex-wrap: wrap;
      }

      .navbar__brand a {
        color: #ffffff;
        text-decoration: none;
        font-size: 1.1rem;
        font-weight: 700;
      }

      .navbar__nav {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
      }

      .navbar__nav a {
        color: #d1d5db;
        text-decoration: none;
        font-weight: 500;
      }

      .navbar__nav a.active,
      .navbar__nav a:hover {
        color: #ffffff;
      }
    `
  ]
})
export class NavbarComponent {}