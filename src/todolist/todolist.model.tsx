import { useEffect, useState } from "react";
import type { ICreateTask } from "../service/CreateTask.service";
import type { IGetallTask } from "../service/GetallTask.service";
import type { IDeleteTask } from "../service/DeleteTask.service";

export function useTodoListModel({
  createTaskService,
  getAllTaskService,
  deleteTaskService,
}: {
  createTaskService: ICreateTask;
  getAllTaskService: IGetallTask;
  deleteTaskService: IDeleteTask;
}) {
  const [todoList, setTodoList] = useState<
    Array<{ id: number; value: string; done: boolean }>
  >([]);

  useEffect(() => {
    getAllTask();
  }, []);

  async function getAllTask() {
    const data = await getAllTaskService.execute();
    setTodoList(data);
  }

  async function addNewTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const taskInput = e.currentTarget.elements.namedItem(
      "task",
    ) as HTMLInputElement;
    const valor = taskInput.value;

    await createTaskService.execute(valor);
    await getAllTask();
    e.target.reset();
  }

  async function deleteTask(id: string) {
    await deleteTaskService.execute(id);
    await getAllTask();
  }

  function doneTask(id: number) {
    setTodoList((old) =>
      old.map((item) => {
        if (item.id === id) {
          return { ...item, done: !item.done };
        }
        return item;
      }),
    );
  }
  return { todoList, addNewTask, deleteTask, doneTask };
}
