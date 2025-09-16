import './todolist.css'
import type { useTodoListModel } from './todolist.model'

export function TodoListView({ todoList, addNewTask, deleteTask, doneTask }: ReturnType<typeof useTodoListModel>) {
  return (
    <>
      <h1>Your Todo List</h1>
      <form onSubmit={addNewTask}>
        <input placeholder="Add new Task" name="task" />
        <button type="submit">+</button>
      </form>

      <section>
        <ul>
          {todoList.map((item) => (
            <li key={item.id} className={item.done ? 'done' : ''}>
              <div>
              <input type="checkbox" onChange={() => doneTask(item.id)} />
              {item.value}
              </div>
              <button onClick={() => deleteTask(item.id)}>&#x2718;</button>
            </li>
          ))}
        </ul>
      </section>
      </>
  )
}