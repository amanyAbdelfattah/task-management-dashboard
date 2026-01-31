import {
  Component,
  inject,
  computed,
  signal,
  resource,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { TaskAnalyticsComponent } from '../components/task-analytics/task-analytics.component';
import { TaskListComponent } from '../../tasks/components/task-list/task-list.component';
import { TaskFormComponent } from '../../tasks/components/task-form/task-form.component';
import { StatisticsApiService } from '../../../core/services/statistics-api.service';
import { TasksApiService } from '../../../core/services/tasks-api.service';
import { Task } from '../../../core/models/task.model';
import { StatisticsCardsComponent } from '../components/statistics-cards/statistics-cards.component';
import { MatIcon } from '@angular/material/icon';
import { TaskFiltersComponent } from '../../tasks/components/task-filters/task-filters.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    CommonModule,
    StatisticsCardsComponent,
    TaskAnalyticsComponent,
    TaskListComponent,
    TaskFiltersComponent,
  ],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss',
  providers: [TasksApiService, StatisticsApiService],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPageComponent {
  private statsApiService = inject(StatisticsApiService);
  private tasksApiService = inject(TasksApiService);
  private dialog = inject(MatDialog);

  stats = toSignal(this.statsApiService.loadStatistics(), { initialValue: [] });
  tasksResource = resource({
    loader: () => firstValueFrom(this.tasksApiService.loadTasks()),
  });

  extraTasks = signal<Task[]>([]);
  deletedTaskIds = signal<string[]>([]);
  currentFilter = signal<string>('All');
  searchQuery = signal<string>('');
  selectedPriority = signal<string>('all');

  setFilter(value: string) {
    this.currentFilter.set(value);
  }

  setPriority(p: string) {
    this.selectedPriority.set(p);
  }
  allTasks = computed(() => {
    const combined = [
      ...this.extraTasks(),
      ...(this.tasksResource.value() ?? []),
    ];

    const unique = combined.filter(
      (task, index, self) =>
        index === self.findIndex((t) => t.id === task.id) &&
        !this.deletedTaskIds().includes(task.id),
    );

    return unique.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(this.searchQuery().toLowerCase());
      const matchesPriority =
        this.selectedPriority() === 'all' ||
        task.priority === this.selectedPriority();

      return matchesSearch && matchesPriority;
    });
  });
  visibleColumns = computed(() =>
    this.currentFilter() === 'All'
      ? ['TO DO', 'IN PROGRESS', 'DONE']
      : [this.currentFilter().toUpperCase()],
  );

  getTasksByCol(columnName: string) {
    const statusMap: Record<string, string> = {
      'TO DO': 'todo',
      'IN PROGRESS': 'in_progress',
      DONE: 'done',
    };
    return this.allTasks().filter((t) => t.status === statusMap[columnName]);
  }

  getCount = (col: string) => this.getTasksByCol(col).length;

  deleteTask(id: string) {
    this.deletedTaskIds.update((ids) => [...ids, id]);
    this.extraTasks.update((list) => list.filter((t) => t.id !== id));
  }

  openAddTaskDialog() {
    const dialogRef = this.dialog.open(TaskFormComponent, { width: '500px' });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const newTask: Task = {
          ...result,
          id: Date.now().toString(),
          assignee: {
            name: result.assignee,
            avatar: result.assignee.charAt(0).toUpperCase(),
          },
        };

        this.extraTasks.update((prev) => [newTask, ...prev]);
      }
    });
  }

  openEditTaskDialog(task: Task) {
    const dialogRef = this.dialog.open(TaskFormComponent, {
      width: '500px',
      data: task,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        const updatedTask = {
          ...task,
          ...result,
          assignee: {
            name:
              typeof result.assignee === 'string'
                ? result.assignee
                : result.assignee?.name,
            avatar:
              (typeof result.assignee === 'string'
                ? result.assignee[0]
                : result.assignee?.name?.[0]
              )?.toUpperCase() || '?',
          },
        };

        this.extraTasks.update((prevTasks) => {
          const index = prevTasks.findIndex((t) => t.id === task.id);

          if (index !== -1) {
            const newTasks = [...prevTasks];
            newTasks[index] = updatedTask;
            return newTasks;
          } else {
            return [updatedTask, ...prevTasks];
          }
        });

        console.log('Update synced successfully!');
      }
    });
  }
}
