import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  currentYear = new Date().getFullYear();
  appTitle = 'Rick and Morty App';
  studentName = 'Cristian David Medina Hernandez';
  studentCode = '90108';
  program = 'Ingeniería de Sistemas';
  university = 'Universidad INCCA de Colombia';
  course = 'Electiva II: Diego Fernando Zárate Pineda';
  github = 'https://github.com/cdmedinah-unincca';
}