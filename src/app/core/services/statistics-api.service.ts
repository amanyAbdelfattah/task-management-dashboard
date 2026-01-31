import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Statistic } from '../models/statistic.model';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StatisticsApiService {
  private http = inject(HttpClient);

  loadStatistics(): Observable<Statistic[]> {
    return this.http.get<{ statistics: Statistic[] }>('data/statistics.json')
      .pipe(map(res => res.statistics));
  }
}
