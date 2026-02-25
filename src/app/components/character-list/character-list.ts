import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CharacterService } from '../../services/character';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './character-list.html',
  styleUrl: './character-list.css'
})
export class CharacterListComponent implements OnInit {

  characters: Character[] = [];
  loading = false;
  errorMessage = '';  //  Para errores reales de HTTP/red
  noResultsMessage = '';  //  Para cuando no hay resultados

  // Filtros
  searchName = '';
  filterStatus = '';

  // Paginación
  currentPage = 1;
  totalPages = 1;
  totalCharacters = 0;

  constructor(private characterService: CharacterService, private router: Router) { }

  ngOnInit(): void {
    this.loadCharacters();
  }

  loadCharacters(): void {
    this.loading = true;
    this.errorMessage = '';
    this.noResultsMessage = '';  //  Limpiar mensaje anterior
    this.characters = [];  //  Limpiar personajes anteriores

    this.characterService.getCharacters(
      this.currentPage,
      this.searchName,
      this.filterStatus
    ).subscribe({
      next: (data) => {
        // VERIFICAR si hay resultados
        if (data.results && data.results.length > 0) {
          this.characters = data.results;
          this.totalPages = data.info.pages;
          this.totalCharacters = data.info.count;
        } else {
          // No hay resultados (pero NO es un error de conexión)
          this.characters = [];
          this.totalPages = 0;
          this.totalCharacters = 0;
          this.noResultsMessage = '🚫 No se encontraron personajes con esos criterios.';
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar personajes:', error);
        // Esto SÍ es un error real de conexión/API
        this.errorMessage = '⚠️ Error de conexión. Intenta más tarde.';
        this.loading = false;
      }
    });
  }

  viewCharacterDetail(id: number): void {
    this.router.navigate(['/character', id]);
  }

  applyFilters(): void {
    this.currentPage = 1;
    this.loadCharacters();
  }

  clearFilters(): void {
    this.searchName = '';
    this.filterStatus = '';
    this.currentPage = 1;
    this.loadCharacters();
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadCharacters();
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadCharacters();
    }
  }

  goToFirstPage(): void {
    if (this.currentPage > 1) {
      this.currentPage = 1;
      this.loadCharacters();
    }
  }

  goToLastPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage = this.totalPages;
      this.loadCharacters();
    }
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Alive': return 'status-alive';
      case 'Dead': return 'status-dead';
      default: return 'status-unknown';
    }
  }
}