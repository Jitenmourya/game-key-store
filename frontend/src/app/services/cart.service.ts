import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart';
import { Game } from '../models/game';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItemsSubject.asObservable();

  addToCart(game: Game): void {
    const currentItems = this.cartItemsSubject.value;
    const existingItem = currentItems.find((item) => item.game.id === game.id);

    if (existingItem) {
      const updatedItems = currentItems.map((item) =>
        item.game.id === game.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      this.cartItemsSubject.next(updatedItems);
      return;
    }

    this.cartItemsSubject.next([...currentItems, { game, quantity: 1 }]);
  }

  removeFromCart(gameId: number): void {
    const updatedItems = this.cartItemsSubject.value.filter((item) => item.game.id !== gameId);
    this.cartItemsSubject.next(updatedItems);
  }
}
