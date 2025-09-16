import type { TaskContract } from "../infra/TaskContract";
import type { Task } from "./../enitity/Task";

export interface IGetallTask {
  execute(): Promise<Task[] | undefined>;
}

export class GetallTaskService implements IGetallTask {
  client: TaskContract;
  constructor(client: TaskContract) {
    this.client = client;
  }

  async execute() {
    return await this.client.getAll();
  }
}
