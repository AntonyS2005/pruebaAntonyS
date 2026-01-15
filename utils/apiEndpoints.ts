const API_VERSION = "/api";

export const ENDPOINTS = {
  MARCA: {
    BUSCAR: `${API_VERSION}/Marca/Buscar/General`,
    BUSCAR_ID: (id: number) => `${API_VERSION}/Marca/BuscarId/${id}`,
    GUARDAR: `${API_VERSION}/Marca/Guardar`,
    MODIFICAR: `${API_VERSION}/Marca/Modificar`,
  },
  PRODUCTO: {
    BUSCAR: `${API_VERSION}/Producto/Buscar`,
    BUSCAR_ID: (id: number) => `${API_VERSION}/Producto/BuscarId/${id}`,
    GUARDAR: `${API_VERSION}/Producto/Guardar`,
    MODIFICAR: `${API_VERSION}/Producto/Modificar`,
  },
  USUARIO: {
    REGISTRO: `${API_VERSION}/Usuario/Registro`,
    LOGIN: `${API_VERSION}/Usuario/Login`,
  },
};
