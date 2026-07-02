import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Matricula } from '../models/matricula.model';

@Injectable({
  providedIn: 'root'
})
export class MatriculaService {
  private apiUrl = 'http://localhost:8085/api/matricula';

  constructor(private http: HttpClient) {}

  listarTodos(): Observable<Matricula[]> {
    return this.http.get<Matricula[]>(`${this.apiUrl}`);
  }

  listarPorEstado(estado: string): Observable<Matricula[]> {
    return this.http.get<Matricula[]>(`${this.apiUrl}/estado?estado=${estado}`);
  }

  buscarPorId(id: number): Observable<Matricula> {
    return this.http.get<Matricula>(`${this.apiUrl}/${id}`);
  }

  guardar(matricula: Matricula): Observable<Matricula> {
    return this.http.post<Matricula>(this.apiUrl, matricula);
  }

  actualizar(id: number, matricula: Matricula): Observable<Matricula> {
    return this.http.put<Matricula>(`${this.apiUrl}/${id}`, matricula);
  }

  eliminar(id: number): Observable<Matricula> {
    return this.http.patch<Matricula>(`${this.apiUrl}/${id}/eliminar`, {});
  }

  restaurar(id: number): Observable<Matricula> {
    return this.http.patch<Matricula>(`${this.apiUrl}/${id}/restaurar`, {});
  }

  eliminarFisico(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  exportarExcel(estado: string): void {
    this.http.get(`${this.apiUrl}/exportar/excel?estado=${estado}`, { responseType: 'blob' })
      .subscribe((blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Reporte_Matriculas_${estado}.xlsx`;
        link.click();
        window.URL.revokeObjectURL(url);
      });
  }

  exportarPdf(estado: string): void {
    this.http.get(`${this.apiUrl}/exportar/pdf?estado=${estado}`, { responseType: 'blob' })
      .subscribe((blob: Blob) => {
        const file = new Blob([blob], { type: 'application/pdf' });
        const fileURL = URL.createObjectURL(file);
        window.open(fileURL, '_blank');
      });
  }
}