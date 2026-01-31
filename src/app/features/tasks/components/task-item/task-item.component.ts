import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { Task } from '../../../../core/models/task.model';
import { PriorityColorPipe } from '../../../../shared/pipes/priority-color.pipe';
import { MatMenuModule } from '@angular/material/menu';
@Component({
  selector: 'app-task-item',
  imports: [
    CommonModule, 
    MatCardModule, 
    MatIconModule, 
    MatButtonModule, 
    MatChipsModule,
    PriorityColorPipe,
    MatMenuModule
  ],
  standalone: true,
  templateUrl: './task-item.component.html',
  styleUrl: './task-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task; 
  @Output() delete = new EventEmitter<string>();
  @Output() edit = new EventEmitter<Task>();
  
  get isOverdue(): boolean {
    return this.task.isOverdue || false;
  }

  onEdit() {
    this.edit.emit(this.task);
  }

  onDelete() {
    if (confirm('Are you sure you want to delete this task?')) {
      this.delete.emit(this.task.id);
    }
  }
}
