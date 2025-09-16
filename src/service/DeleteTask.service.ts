import type { TaskContract } from "../infra/TaskContract";

export interface IDeleteTask {
  execute(id: string): Promise<boolean>;
}

export class DeleteTaskService implements IDeleteTask {
  client: TaskContract;
  constructor(client: TaskContract) {
    this.client = client;
  }

  async execute(id: string): Promise<boolean> {
    return await this.client.delete(id);
  }
}
