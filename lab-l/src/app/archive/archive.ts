import { Component, OnInit } from '@angular/core';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';

@Component({
  selector: 'app-archive',
  standalone: true,
  imports: [],
  templateUrl: './archive.html',
  styleUrl: './archive.css'
})
export class Archive implements OnInit {

  tasks: Task[] = [];

  constructor(
    private tasksService: TasksService
  ) {}

  ngOnInit(): void {
    this.tasksService.index(true).subscribe({
      next: (tasks: Task[]) => {
        this.tasks = tasks;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  delete(task: Task): void {
    if (!confirm('Are you sure?')) {
      return;
    }

    this.tasksService.delete(task).subscribe({
      next: () => {
        this.ngOnInit();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
