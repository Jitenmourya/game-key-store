import { Injectable } from '@angular/core';
import { Game } from '../models/game';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private readonly games: Game[] = [
    {
      id: 1,
      title: 'Cyberpunk 2077',
      price: 1499,
      rating: 4.6,
      description: 'A futuristic open-world RPG packed with cybernetic action.',
      image: 'https://via.placeholder.com/400x240?text=Cyberpunk+2077'
    },
    {
      id: 2,
      title: 'GTA V',
      price: 999,
      rating: 4.8,
      description: 'The ultimate open-world crime adventure with a huge map.',
      image: 'https://via.placeholder.com/400x240?text=GTA+V'
    },
    {
      id: 3,
      title: 'FIFA 25',
      price: 2499,
      rating: 4.4,
      description: 'The latest football simulator with immersive gameplay.',
      image: 'https://via.placeholder.com/400x240?text=FIFA+25'
    }
  ];

  getGames(): Game[] {
    return [...this.games];
  }
}
