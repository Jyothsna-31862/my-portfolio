// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('my-angular-app');
// }

import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

interface Project {
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  live?: string;
}

interface Skill {
  name: string;
  level: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  isScrolled = false;

  formData = {
    name: '',
    email: '',
    message: ''
  };

  successMessage = '';

  experiences: Experience[] = [
    {
      role: 'Java Full Stack Developer',
      company: 'Kolomolo',
      period: '2024 - Present',
      description: 'Building scalable web applications using Java, Spring Boot, Angular and MySQL.'
    },
    {
      role: 'Java Developer Intern',
      company: 'INRY',
      period: '2023 - 2024',
      description: 'Worked on backend APIs, database design and UI development.'
    }
  ];

  projects: Project[] = [
    {
      title: 'Task Stream Application',
      description: 'Project management system with Kanban boards, authentication and role-based access.',
      technologies: ['Java', 'Spring Boot', 'Angular', 'MySQL'],
      github: 'https://github.com/'
    },
    {
      title: 'Library Management System',
      description: 'System for managing books, users and lending operations.',
      technologies: ['Java', 'Spring Boot', 'Hibernate', 'MySQL']
    },
    {
      title: 'Expense Tracker',
      description: 'Track income, expenses and generate reports.',
      technologies: ['Java', 'Spring Boot', 'Angular']
    }
  ];

  skills: Skill[] = [
    { name: 'Java', level: 95 },
    { name: 'Spring Boot', level: 90 },
    { name: 'Hibernate / JPA', level: 85 },
    { name: 'Angular', level: 80 },
    { name: 'MySQL', level: 85 },
    { name: 'REST APIs', level: 90 },
    { name: 'Git & GitHub', level: 85 }
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled = window.scrollY > 60;
  }

  submitForm() {
    this.successMessage = "Thank you! I'll get back to you soon.";
    setTimeout(() => {
      this.formData = { name: '', email: '', message: '' };
      this.successMessage = '';
    }, 3000);
  }
}
