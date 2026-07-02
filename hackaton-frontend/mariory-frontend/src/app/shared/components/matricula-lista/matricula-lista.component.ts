import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatriculaService } from '../../../core/services/matricula.service';
import { Matricula } from '../../../core/models/matricula.model';
import { MatriculaFormComponent } from '../matricula-form/matricula-form.component';

@Component({
  selector: 'app-matricula-lista',
  standalone: true,
  imports: [CommonModule, FormsModule, MatriculaFormComponent],
  templateUrl: './matricula-lista.component.html'
})
export class MatriculaListaComponent implements OnInit {
  matriculas: Matricula[] = [];
  estadoActual = 'Activo';
  pestanaActual = 'maestra';

  idSeleccionadoParaEditar: number | null = null;
  filtroEstudiante: string = '';
  filtroCarrera: string = '';

  constructor(private matriculaService: MatriculaService) {}

  ngOnInit(): void {
    this.cargarMatriculas('Activo');
  }

  cambiarPestana(pestana: string): void {
    this.pestanaActual = pestana;
    if (pestana === 'maestra') {
      this.cargarMatriculas(this.estadoActual);
    }
  }

  cargarMatriculas(estado: string): void {
    this.estadoActual = estado;
    this.matriculaService.listarPorEstado(estado).subscribe(data => {
      this.matriculas = data;
    });
  }

  prepararEdicion(id: number): void {
    this.idSeleccionadoParaEditar = id;
  }

  eliminarLogico(id: number): void {
    if (confirm('¿Confirmar la baja lógica de esta matrícula?')) {
      this.matriculaService.eliminar(id).subscribe(() => this.cargarMatriculas(this.estadoActual));
    }
  }

  restaurar(id: number): void {
    this.matriculaService.restaurar(id).subscribe(() => this.cargarMatriculas('Inactivo'));
  }

  eliminarFisico(id: number): void {
    if (confirm('¡ADVERTENCIA! Esto borrará el registro permanentemente. ¿Deseas continuar?')) {
      this.matriculaService.eliminarFisico(id).subscribe(() => this.cargarMatriculas(this.estadoActual));
    }
  }

  descargarExcel(): void {
    this.matriculaService.exportarExcel(this.estadoActual);
  }

  descargarPdf(): void {
    this.matriculaService.exportarPdf(this.estadoActual);
  }

  obtenerMatriculasFiltradas(): Matricula[] {
    return this.matriculas.filter(m => {
      const coincideEstudiante = m.estudiante.toLowerCase().includes(this.filtroEstudiante.toLowerCase());
      const coincideCarrera = m.nombreCarrera.toLowerCase().includes(this.filtroCarrera.toLowerCase());
      return coincideEstudiante && coincideCarrera;
    });
  }

  getCarrerasUnicas(): string[] {
    const carreras = new Set<string>();
    this.matriculas.forEach(m => carreras.add(m.nombreCarrera));
    return Array.from(carreras);
  }

  getSedesUnicas(): string[] {
    const sedes = new Set<string>();
    this.matriculas.forEach(m => sedes.add(m.nombreSede));
    return Array.from(sedes);
  }

  getTotalRecaudado(): number {
    return this.matriculas.reduce((sum, m) => sum + (m.monto || 0), 0);
  }
}