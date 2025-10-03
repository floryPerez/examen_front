import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // ← necesario para *ngFor, *ngIf, etc.
import { FormsModule } from '@angular/forms';   // ← si hay ngModel
import { RouterModule } from '@angular/router';
import { DependenciaService, Dependencia } from '../services/dependencia.service';

@Component({
  selector: 'app-dependencias-list',
  templateUrl: './dependencias-list.component.html',
  styleUrls: ['./dependencias-list.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule] // ← aquí
})
export class DependenciasListComponent implements OnInit {
  dependencias: Dependencia[] = [];
  nombreBusqueda: string = '';
  page: number = 0;
  totalPages: number = 1;

  constructor(private servicio: DependenciaService) { }

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.servicio.listar(this.page).subscribe(data => {
      this.dependencias = data.content;
      this.totalPages = data.totalPages;
    });
  }

  buscar(): void {
    this.servicio.buscar(this.nombreBusqueda, this.page).subscribe(data => {
      this.dependencias = data.content;
      this.totalPages = data.totalPages;
    });
  }

  eliminar(id?: number): void {
  if (id == null) return; // si no hay id, no hacemos nada
  this.servicio.eliminar(id).subscribe(() => this.listar());
}


  paginaAnterior(): void {
    if (this.page > 0) { this.page--; this.listar(); }
  }

  paginaSiguiente(): void {
    if (this.page + 1 < this.totalPages) { this.page++; this.listar(); }
  }
}
