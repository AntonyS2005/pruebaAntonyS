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
  // Propiedad opcional para mostrar el nombre de la marca en la tabla si hacemos un join en el frontend
  marcaNombre?: string; 
}