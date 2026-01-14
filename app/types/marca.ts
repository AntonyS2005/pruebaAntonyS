export interface Marca {
  idMarca: number;
  nombre: string;
  descripcion: string;
  activo: number; 
  usuarioIng?: string;
  fechaIng?: string;
  usuarioAct?: string;
  fechaAct?: string;
}