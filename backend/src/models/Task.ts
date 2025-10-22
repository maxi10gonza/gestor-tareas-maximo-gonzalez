import { Schema, model } from "mongoose";
import type { Estado } from "../types.js";

const TaskSchema = new Schema(
  {
    titulo: { type: String, required: true, trim: true },
    descripcion: { type: String, default: "" },
    estado: { type: String, enum: ["pendiente", "completada"], default: "pendiente" }
  },
  { timestamps: true }
);

export interface TaskDoc {
  _id: string;
  titulo: string;
  descripcion: string;
  estado: Estado;
  createdAt: Date;
  updatedAt: Date;
}

export const Task = model<TaskDoc>("Task", TaskSchema);
