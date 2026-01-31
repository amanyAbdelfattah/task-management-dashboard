import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../../core/models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TasksApiService {
  private http = inject(HttpClient);

  loadTasks(): Observable<Task[]> {
    return this.http.get<Task[]>('data/tasks.json').pipe(
    );
  }
}
