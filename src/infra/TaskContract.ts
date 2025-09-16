import type { Task } from "../enitity/Task";

export interface TaskContract {
  save(data: unknown): Promise<boolean>;
  getAll(): Promise<Task[] | undefined>;
  delete(id: string): Promise<boolean>;
}
