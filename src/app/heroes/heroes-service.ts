import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HeroesService {

  constructor(private http: HttpClient) { }

  getHeroes() {
    return this.http.get<any>(
      'https://dragonball-api.com/api/characters?limit=100'
    );
  }
}