import { Component } from '@angular/core';

@Component({
  selector: 'students',
  template: `<h1>{{ getTitle() }} — {{ getCurrentDate() }}</h1>`
})
export class StudentsComponent {
  title = 'Students List';

  getTitle(): string {
    return this.title;
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString();
  }
}
