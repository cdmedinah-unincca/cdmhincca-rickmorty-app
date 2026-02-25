import { Routes } from '@angular/router';
import { CharacterListComponent } from './components/character-list/character-list';
import { CharacterDetailComponent } from './components/character-detail/character-detail';

export const routes: Routes = [
    // Ruta principal - Lista de personajes
    {
        path: '',
        component: CharacterListComponent,
        title: 'Rick and Morty - Personajes'
    },
    // Ruta de detalle - con parámetro :id
    {
        path: 'character/:id',
        component: CharacterDetailComponent,
        title: 'Rick and Morty - Detalle'
    },
    // Ruta comodín para 404 (redirige a inicio)
    {
        path: '**',
        redirectTo: ''
    }
];