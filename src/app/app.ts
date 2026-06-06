import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  employees = [
    { id: 101, name: 'John Doe', department: 'IT' },
    { id: 102, name: 'Ankita', department: 'HR' },
    { id: 103, name: 'Rahul', department: 'Finance' },
    { id: 104, name: 'Priya', department: 'Marketing' }
  ];

}