import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Dependencia {
  id?: number;
  nombre: string;
  direccion?: string;
  telefono?: string;
  activo: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DependenciaService {
  private api = 'http://localhost:8080/api/dependencias';

  constructor(private http: HttpClient) { }

  listar(page = 0, size = 10): Observable<any> {
    return this.http.get(`${this.api}?page=${page}&size=${size}`);
  }

  buscar(nombre: string, page = 0, size = 10): Observable<any> {
    return this.http.get(`${this.api}/buscar?nombre=${nombre}&page=${page}&size=${size}`);
  }

  crear(dep: Dependencia): Observable<Dependencia> {
    return this.http.post<Dependencia>(this.api, dep);
  }

  actualizar(id: number, dep: Dependencia): Observable<Dependencia> {
    return this.http.put<Dependencia>(`${this.api}/${id}`, dep);
  }

  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}
