export interface Usuario {
  idUsuario: number;
  username: string;
  password?: string; 
  email?: string;
  activo: number;
  usuarioIng?: string;
  fechaIng?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}
