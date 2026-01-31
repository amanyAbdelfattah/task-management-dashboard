import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of, delay } from 'rxjs';
import { Task } from '../models/task.model'; 

@Injectable({
  providedIn: 'root'
})
export class TasksApiService {
  private http = inject(HttpClient);
  private readonly JSON_URL = 'data/tasks.json';

  loadTasks(): Observable<Task[]> {
    return this.http.get<{ tasks: Task[], meta: any }>(this.JSON_URL).pipe(
      map(response => response.tasks)
    );
  }

  getTaskById(id: string): Observable<Task | undefined> {
    return this.loadTasks().pipe(
      map(tasks => tasks.find(t => t.id === id))
    );
  }

  createTask(task: Task): Observable<Task> {
    return of(task).pipe(delay(800)); 
  }
}