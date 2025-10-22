export type Estado = "pendiente" | "completada";

export interface TaskDTO {
  titulo: string;
  descripcion?: string;
  estado?: Estado;
}
