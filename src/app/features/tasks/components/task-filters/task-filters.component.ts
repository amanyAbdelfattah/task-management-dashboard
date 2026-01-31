import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-task-filters',
  standalone: true,
  imports: [MatIconModule, MatMenuModule, CommonModule],
  templateUrl: './task-filters.component.html',
  styleUrl: './task-filters.component.scss',
})
export class TaskFiltersComponent {
  search = output<string>();
  statusChange = output<string>();
  priorityChange = output<string>();

  currentFilter = input<string>('All');
  selectedPriority = input<string>('all');

  filterChanged = output<string>();
  priorityChanged = output<string>();
  searchChanged = output<string>();
  addTask = output<void>();

  setFilter(filter: string) {
    this.filterChanged.emit(filter);
  }

  onSearch(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.searchChanged.emit(inputElement.value);
  }

  setPriority(p: string) {
    this.priorityChanged.emit(p);
  }

  openAddTaskDialog() {
    this.addTask.emit();
  }
}
