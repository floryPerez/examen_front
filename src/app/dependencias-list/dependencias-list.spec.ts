import { Component, OnInit } from '@angular/core';
import { DependenciaService, Dependencia } from '../services/dependencia.service';

@Component({
  selector: 'app-dependencias-list',
  templateUrl: './dependencias-list.component.html',
  styleUrls: ['./dependencias-list.component.css']
})
export class DependenciasListComponent implements OnInit {

  dependencias: Dependencia[] = [];
  nombreBusqueda: string = '';
  page = 0;
  size = 10;
  totalPages = 0;

  constructor(private servicio: DependenciaService) { }

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.servicio.listar(this.page, this.size).subscribe(data => {
      this.dependencias = data.content;
      this.totalPages = data.totalPages;
    });
  }

  buscar(): void {
    if (this.nombreBusqueda.trim() === '') {
      this.listar();
      return;
    }
    this.servicio.buscar(this.nombreBusqueda, this.page, this.size).subscribe(data => {
      this.dependencias = data.content;
      this.totalPages = data.totalPages;
    });
  }

  eliminar(id?: number): void {
    if (id && confirm('¿Seguro que quieres eliminar?')) {
      this.servicio.eliminar(id).subscribe(() => this.listar());
    }
  }

  paginaSiguiente(): void {
    if (this.page + 1 < this.totalPages) {
      this.page++;
      this.listar();
    }
  }

  paginaAnterior(): void {
    if (this.page > 0) {
      this.page--;
      this.listar();
    }
  }
}
