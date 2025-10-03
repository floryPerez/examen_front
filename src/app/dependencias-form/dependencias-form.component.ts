import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { DependenciaService, Dependencia } from '../services/dependencia.service';

@Component({
  selector: 'app-dependencias-form',
  templateUrl: './dependencias-form.component.html',
  styleUrls: ['./dependencias-form.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule] // ← necesario para ngModel y routerLink
})
export class DependenciasFormComponent implements OnInit {

  dependencia: Dependencia = { nombre: '', direccion: '', telefono: '', activo: true };
  id?: number;

  constructor(
    private servicio: DependenciaService,
    private route: ActivatedRoute,
    public router: Router
  ) { }

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.servicio.listar().subscribe(data => {
        const dep = data.content.find((d: Dependencia) => d.id === +this.id!);
        if (dep) this.dependencia = dep;
      });
    }
  }

  guardar(): void {
    if (this.id) {
      this.servicio.actualizar(this.id, this.dependencia).subscribe(() => this.router.navigate(['/']));
    } else {
      this.servicio.crear(this.dependencia).subscribe(() => this.router.navigate(['/']));
    }
  }
}
