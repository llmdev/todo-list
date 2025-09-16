import type { Task } from "../../enitity/Task";
import type { TaskContract } from "../TaskContract";

export class LocalStorageAdapter implements TaskContract {
  name: string;
  constructor(name: string) {
    const localstorageData = window.localStorage.getItem(name);
    if (!localstorageData) {
      window.localStorage.setItem(name, JSON.stringify({ data: [] }));
    }
    this.name = name;
  }

  delete(id: string): Promise<boolean> {
    return Promise.resolve().then(() => {
      const localStorage = window.localStorage.getItem(this.name);
      if (localStorage) {
        const parsedLS = JSON.parse(localStorage);
        const filteredData = parsedLS.data.filter(
          (data: { id: string }) => data.id !== id,
        );
        window.localStorage.setItem(
          this.name,
          JSON.stringify({ data: filteredData }),
        );
        return true;
      }

      return false;
    });
  }

  getAll(): Promise<Task[] | undefined> {
    return Promise.resolve()
      .then(() => {
        const localStorage = window.localStorage.getItem(this.name);
        if (localStorage) {
          const parsedLS = JSON.parse(localStorage);
          return parsedLS.data;
        } else {
          throw new Error();
        }
      })
      .catch(() => undefined);
  }

  save(data: unknown): Promise<boolean> {
    return Promise.resolve()
      .then(() => {
        const actualContent = window.localStorage.getItem(this.name);

        if (actualContent) {
          const parsedData = JSON.parse(actualContent);
          const newData = [...parsedData.data, data];
          window.localStorage.setItem(
            this.name,
            JSON.stringify({ data: newData }),
          );
          return true;
        }

        return false;
      })
      .catch(() => false);
  }
}
