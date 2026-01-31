import { TaskPriority } from '../../core/models/task.model';
import { PriorityColorPipe } from './priority-color.pipe';

describe('PriorityColorPipe', () => {
  let pipe: PriorityColorPipe;

  beforeEach(() => {
    pipe = new PriorityColorPipe();
  });

  it('should return "red" for high priority', () => {
    expect(pipe.transform('high')).toBe('red');
  });

  it('should return "orange" for medium priority', () => {
    expect(pipe.transform('medium')).toBe('orange');
  });

  it('should return "blue" for unknown priority', () => {
    expect(pipe.transform('any' as TaskPriority)).toBe('blue');
  });
});