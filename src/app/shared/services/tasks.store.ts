import { Injectable, signal, Signal } from '@angular/core';
import { TasksApiService } from './tasks-api.service';
import { tap } from 'rxjs/operators';
import { Task } from '../../core/models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskStore {
  private _tasks = signal<Task[]>([]);
  readonly tasks: Signal<Task[]> = this._tasks;

  constructor(private api: TasksApiService) {}

  loadTasks() {
    this.api.loadTasks()
      .pipe(tap(tasks => this._tasks.set(tasks)))
      .subscribe();
  }

  addTask(task: Task) {
    this._tasks.update(tasks => [...tasks, task]);
  }

  updateTask(taskId: string, changes: Partial<Task>) {
    this._tasks.update(tasks =>
      tasks.map(t => t.id === taskId ? { ...t, ...changes } : t)
    );
  }

  deleteTask(taskId: string) {
    this._tasks.update(tasks => tasks.filter(t => t.id !== taskId));
  }
}
