export interface Matricula {
  id?: number;
  idMatricula: string;
  estudiante: string;
  nombreCarrera: string;
  nombreSede: string;
  promotor: string;
  monto: number;
  estado?: string;
  fechaCreacion?: string;
  fechaActualizacion?: string;
  fechaEliminacion?: string;
  fechaRestauracion?: string;
}