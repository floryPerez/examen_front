import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DependenciaService, Dependencia } from '../services/dependencia.service';

@Component({
  selector: 'app-dependencias-form',
  templateUrl: './dependencias-form.component.html',
  styleUrls: ['./dependencias-form.component.css']
})
export class DependenciasFormComponent implements OnInit {

  dependencia: Dependencia = { nombre: '', direccion: '', telefono: '', activo: true };
  id?: number;

  constructor(private servicio: DependenciaService,
              private route: ActivatedRoute,
              private router: Router) { }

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
