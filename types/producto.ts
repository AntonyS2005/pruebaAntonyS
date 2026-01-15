export interface Producto {
  idProducto: number;
  idMarca: number; // Llave foránea
  nombre: string;
  descripcion: string;
  costo: number;
  stock: number;
  activo: number;
  usuarioIng?: string;
  fechaIng?: string;
  usuarioAct?: string;
  fechaAct?: string;
  marcaNombre?: string; 
}