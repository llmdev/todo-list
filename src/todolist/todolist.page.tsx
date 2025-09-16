import { useMemo } from "react";
import { CreateTaskService } from "../service/CreateTask.service";
import { useTodoListModel } from "./todolist.model";
import { TodoListView } from "./todolist.view";
import { LocalStorageAdapter } from "../infra/localstorage/Localstorage.adapter";
import { GetallTaskService } from "../service/GetallTask.service";
import { DeleteTaskService } from "../service/DeleteTask.service";

export function TodoListPage() {
  const localstorageClient = new LocalStorageAdapter("tasks");
  const createTaskService = useMemo(
    () => new CreateTaskService(localstorageClient),
    [],
  );
  const getAllTaskService = useMemo(
    () => new GetallTaskService(localstorageClient),
    [],
  );
  const deleteTaskService = useMemo(
    () => new DeleteTaskService(localstorageClient),
    [],
  );

  const methods = useTodoListModel({
    createTaskService,
    getAllTaskService,
    deleteTaskService,
  });

  return <TodoListView {...methods} />;
}
