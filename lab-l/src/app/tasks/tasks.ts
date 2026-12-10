import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks implements OnInit {

  tasks: Task[] = [];
  newTask: Task = {};

  constructor(
    private tasksService: TasksService
  ) {}

  ngOnInit(): void {
    this.tasksService.index(false).subscribe({
      next: (tasks: Task[]) => {
        this.tasks = tasks;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  addTask(): void {
    const task: Task = {
      title: this.newTask.title,
      deadline: this.newTask.deadline,
      completed: false,
      archived: false
    };
  
    this.tasksService.post(task).subscribe({
      next: () => {
        this.newTask = {};
        this.ngOnInit();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
  handleChange(task: Task): void {
    this.tasksService.put(task).subscribe({
      next: () => {
        this.ngOnInit();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
  archiveCompleted(): void {
    const observables = this.tasks
      .filter(task => task.completed)
      .map(task => {
        task.archived = true;
        return this.tasksService.put(task);
      });
    if (observables.length === 0) {
      return;
    }
    forkJoin(observables).subscribe({
      next: () => {
        this.ngOnInit();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}