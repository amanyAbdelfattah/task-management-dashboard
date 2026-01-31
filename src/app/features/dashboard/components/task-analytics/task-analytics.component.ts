import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { ChartData, ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { Task } from '../../../../core/models/task.model';

@Component({
  selector: 'app-task-analytics',
  imports: [BaseChartDirective, MatCardModule],
  templateUrl: './task-analytics.component.html',
  styleUrl: './task-analytics.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskAnalyticsComponent {
tasks = input.required<Task[]>();

  pieChartData = computed<ChartData<'pie'>>(() => {
    const t = this.tasks();
    const counts = {
      high: t.filter(x => x.priority === 'high').length,
      medium: t.filter(x => x.priority === 'medium').length,
      low: t.filter(x => x.priority === 'low').length
    };

    return {
      labels: ['High', 'Medium', 'Low'],
      datasets: [{
        data: [counts.high, counts.medium, counts.low],
        backgroundColor: ['#ef4444', '#3b82f6', '#10b981'],
        hoverBackgroundColor: ['#dc2626', '#2563eb', '#059669'],
        borderWidth: 0,
      }]
    };
  });

  public pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { usePointStyle: true, padding: 20 }
      }
    }
  };
}
