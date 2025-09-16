import type { Task } from "../enitity/Task";
import type { TaskContract } from "../infra/TaskContract";

export interface ICreateTask {
  execute(value: string): Promise<Task | undefined>;
}

export class CreateTaskService implements ICreateTask {
  client: TaskContract;
  constructor(client: TaskContract) {
    this.client = client;
  }

  async execute(value: string) {
    const newTask = {
      id: Date.now() + Math.random(),
      value: value,
      done: false,
    };

    if (await this.client.save(newTask)) {
      return newTask;
    }

    return undefined;
  }
}
