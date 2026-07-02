import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatriculaService } from '../../../core/services/matricula.service';
import { Matricula } from '../../../core/models/matricula.model';

@Component({
  selector: 'app-matricula-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './matricula-form.component.html'
})
export class MatriculaFormComponent implements OnChanges {
  @Input() matriculaIdEditar: number | null = null;
  @Output() operacionExitosa = new EventEmitter<void>();

  matriculaForm: FormGroup;
  isEdicion = false;

  constructor(private fb: FormBuilder, private matriculaService: MatriculaService) {
    this.matriculaForm = this.fb.group({
      idMatricula: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      estudiante: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      nombreCarrera: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      nombreSede: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      promotor: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      monto: [0, [Validators.required, Validators.min(0), Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      estado: ['Activo', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['matriculaIdEditar'] && this.matriculaIdEditar) {
      this.isEdicion = true;
      this.matriculaService.buscarPorId(this.matriculaIdEditar).subscribe((matricula: Matricula) => {
        this.matriculaForm.patchValue(matricula);
      });
    } else if (changes['matriculaIdEditar'] && !this.matriculaIdEditar) {
      this.resetFormulario();
    }
  }

  guardar(): void {
    if (this.matriculaForm.invalid) {
      this.matriculaForm.markAllAsTouched();
      alert('Por favor, complete todos los campos correctamente.');
      return;
    }

    const datosMatricula: Matricula = this.matriculaForm.value;

    if (this.isEdicion && this.matriculaIdEditar) {
      this.matriculaService.actualizar(this.matriculaIdEditar, datosMatricula).subscribe(
        () => {
          alert('Matricula actualizada con exito.');
          this.resetFormulario();
          this.operacionExitosa.emit();
        },
        (error) => {
          alert('Error al actualizar: ' + error.message);
        }
      );
    } else {
      this.matriculaService.guardar(datosMatricula).subscribe(
        () => {
          alert('Nueva matricula registrada exitosamente.');
          this.resetFormulario();
          this.operacionExitosa.emit();
        },
        (error) => {
          alert('Error al guardar: ' + error.message);
        }
      );
    }
  }

  resetFormulario(): void {
    this.matriculaForm.reset({ monto: 0, estado: 'Activo' });
    this.isEdicion = false;
    this.matriculaIdEditar = null;
  }

  // Getters para validaciones en template
  get idMatricula() {
    return this.matriculaForm.get('idMatricula');
  }

  get estudiante() {
    return this.matriculaForm.get('estudiante');
  }

  get nombreCarrera() {
    return this.matriculaForm.get('nombreCarrera');
  }

  get nombreSede() {
    return this.matriculaForm.get('nombreSede');
  }

  get promotor() {
    return this.matriculaForm.get('promotor');
  }

  get monto() {
    return this.matriculaForm.get('monto');
  }

  get estado() {
    return this.matriculaForm.get('estado');
  }
}