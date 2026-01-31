import { Component, computed, inject, resource, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { Task } from '../../../core/models/task.model';
import { TasksApiService } from '../../../core/services/tasks-api.service';
import { TaskFiltersComponent } from '../components/task-filters/task-filters.component';
import { TaskListComponent } from '../components/task-list/task-list.component';
import { TaskFormComponent } from '../components/task-form/task-form.component';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [
    CommonModule,
    TaskListComponent,
    TaskFiltersComponent,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
  ],
  template: `
    <div class="tasks-page-container p-6">
      <header class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold">Tasks Management</h2>
        <button mat-raised-button color="primary" (click)="openAddTaskDialog()">
          <mat-icon>add</mat-icon> Create Task
        </button>
      </header>

      <app-task-filters
        (search)="searchQuery.set($event)"
        (statusChange)="selectedStatus.set($event)"
        (priorityChange)="selectedPriority.set($event)"
      >
      </app-task-filters>

      <main class="mt-4">
        @if (tasksResource.isLoading()) {
          <div class="flex justify-center p-10">Loading...</div>
        } @else {
          <app-task-list
            [tasks]="allTasks()"
            (delete)="deleteTask($event)"
            (edit)="openEditTaskDialog($event)"
          >
          </app-task-list>
        }
      </main>
    </div>
  `,
  providers: [TasksApiService],
})
export class TasksPageComponent {
  private tasksApiService = inject(TasksApiService);
  private dialog = inject(MatDialog);

  tasksResource = resource({
    loader: () => firstValueFrom(this.tasksApiService.loadTasks()),
  });

  extraTasks = signal<Task[]>([]);
  deletedTaskIds = signal<string[]>([]);

  searchQuery = signal('');
  selectedStatus = signal('All');
  selectedPriority = signal('all');

  allTasks = computed(() => {
    const originalJSON = this.tasksResource.value() ?? [];
    const localUpdates = this.extraTasks();
    const deletedIds = this.deletedTaskIds();

    const combined = [...localUpdates, ...originalJSON];
    const uniqueTasks = combined.filter(
      (task, index, self) => index === self.findIndex((t) => t.id === task.id),
    );

    return uniqueTasks.filter((task) => {
      if (deletedIds.includes(task.id)) return false;

      const matchesSearch = task.title
        .toLowerCase()
        .includes(this.searchQuery().toLowerCase());
      const matchesStatus =
        this.selectedStatus() === 'All' ||
        task.status.replace('_', ' ').toUpperCase() ===
          this.selectedStatus().toUpperCase();
      const matchesPriority =
        this.selectedPriority() === 'all' ||
        task.priority === this.selectedPriority();

      return matchesSearch && matchesStatus && matchesPriority;
    });
  });

  openAddTaskDialog() {
    const dialogRef = this.dialog.open(TaskFormComponent, { width: '500px' });
    dialogRef.afterClosed().subscribe((result) => {
      if (result)
        this.extraTasks.update((prev) => [this.formatNewTask(result), ...prev]);
    });
  }

  openEditTaskDialog(task: Task) {
    const dialogRef = this.dialog.open(TaskFormComponent, {
      width: '500px',
      data: task,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result) this.updateLocalTask({ ...task, ...result });
    });
  }

  deleteTask(taskId: string) {
    this.deletedTaskIds.update((ids) => [...ids, taskId]);
    this.extraTasks.update((tasks) => tasks.filter((t) => t.id !== taskId));
  }

  private updateLocalTask(updatedTask: Task) {
    this.extraTasks.update((prev) => {
      const index = prev.findIndex((t) => t.id === updatedTask.id);
      if (index !== -1) {
        const newTasks = [...prev];
        newTasks[index] = updatedTask;
        return newTasks;
      }
      return [updatedTask, ...prev];
    });
  }

  private formatNewTask(data: any): Task {
    return {
      ...data,
      id: Date.now().toString(),
      assignee: { name: data.assignee, avatar: data.assignee[0].toUpperCase() },
    };
  }
}
