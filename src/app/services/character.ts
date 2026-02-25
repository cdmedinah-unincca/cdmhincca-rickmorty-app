import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
// Ajusta la ruta del modelo
import { Character, CharacterResponse } from '../models/character.model';

@Injectable({
  providedIn: 'root'
})
export class CharacterService {
  private apiUrl = 'https://rickandmortyapi.com/api/character';

  constructor(private http: HttpClient) { }

  getCharacters(
    page: number = 1,
    name: string = '',
    status: string = ''
  ): Observable<CharacterResponse> {

    let params = new HttpParams()
      .set('page', page.toString());

    if (name) params = params.set('name', name);
    if (status) params = params.set('status', status);

    return this.http.get<CharacterResponse>(this.apiUrl, { params });
  }

  getCharacterById(id: string): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/${id}`);
  }
}