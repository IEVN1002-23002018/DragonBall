import { Component, OnInit } from '@angular/core';
import { IHeroes } from '../heroes';
import { HeroesService } from '../heroes-service';

@Component({
  selector: 'app-heroes-list',
  standalone: false,
  templateUrl: './heroes-list.html',
  styleUrl: './heroes-list.css'
})
export class HeroesList implements OnInit {

  heroes: IHeroes[] = [];
  filtro: string = '';

  constructor(private heroesService: HeroesService) { }

  ngOnInit(): void {
    this.heroesService.getHeroes().subscribe({
      next: (data) => {
        this.heroes = data.items;
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
}