import { Pipe, PipeTransform } from '@angular/core';
import { IHeroes } from './heroes';

@Pipe({
  name: 'heroesFilter',
  standalone: false
})
export class HeroesFilterPipe implements PipeTransform {

  transform(heroes: IHeroes[], filtro: string): IHeroes[] {

    if (!filtro) {
      return heroes;
    }

    return heroes.filter(hero =>
      hero.name.toLowerCase().includes(filtro.toLowerCase())
    );
  }
}