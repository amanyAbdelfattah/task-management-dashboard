import { Component, input } from '@angular/core';
import { StatCardComponent } from '../../../../shared/UI/stat-card/stat-card.component';

@Component({
  selector: 'app-statistics-cards',
  imports: [StatCardComponent],
  templateUrl: './statistics-cards.component.html',
  styleUrl: './statistics-cards.component.scss'
})
export class StatisticsCardsComponent {
stats = input.required<any[]>();
}
