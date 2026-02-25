import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CharacterService } from '../../services/character';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-character-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './character-detail.html',
  styleUrl: './character-detail.css'
})
export class CharacterDetailComponent implements OnInit {

  character: Character | null = null;
  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,      //  Para obtener el parámetro :id
    private router: Router,             //  Para navegación programática
    private characterService: CharacterService
  ) { }

  ngOnInit(): void {
    this.loadCharacterDetail();
  }

  loadCharacterDetail(): void {
    this.loading = true;
    this.errorMessage = '';

    // Obtener el parámetro 'id' de la URL
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.errorMessage = 'ID de personaje no válido';
      this.loading = false;
      return;
    }

    // Buscar el personaje específico por ID
    this.characterService.getCharacterById(id).subscribe({
      next: (data) => {
        this.character = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar detalle:', error);
        this.errorMessage = 'No se pudo cargar la información del personaje';
        this.loading = false;
      }
    });
  }

  goBack(): void {
    // Navegar de vuelta a la lista
    this.router.navigate(['']);
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Alive': return 'status-alive';
      case 'Dead': return 'status-dead';
      default: return 'status-unknown';
    }
  }
}