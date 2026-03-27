import { Component } from '@angular/core';

interface Project {
  name: string;
  client: string;
  duration: string;
  technologies: string[];
  responsibilities: string[];
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      name: 'E-Commerce Platform',
      client: 'TechCorp Inc.',
      duration: 'January 2023 - June 2023',
      technologies: ['ASP.NET Core', 'SQL Server', 'Stripe API'],
      responsibilities: [
        'Developed secure backend APIs for user management',
        'Integrated Stripe payment gateway for transactions',
        'Designed and optimized database schema',
        'Implemented authentication and authorization',
        'Created responsive product catalog interface'
      ]
    },
    {
      name: 'Task Management App',
      client: 'Innovate Solutions',
      duration: 'March 2023 - September 2023',
      technologies: ['Angular', 'TypeScript', 'Firebase'],
      responsibilities: [
        'Built responsive single-page application UI',
        'Implemented real-time collaboration features',
        'Configured Firebase for data storage and auth',
        'Developed task assignment and tracking system',
        'Integrated push notifications for updates'
      ]
    },
    {
      name: 'Cloud File Storage Service',
      client: 'CloudTech Ltd.',
      duration: 'July 2023 - December 2023',
      technologies: ['Azure Blob Storage', 'Azure Functions', 'C#'],
      responsibilities: [
        'Developed serverless Azure Functions for file operations',
        'Managed Azure Blob Storage for scalable file handling',
        'Implemented security policies and access controls',
        'Created RESTful APIs for file upload/download',
        'Optimized performance for large file transfers'
      ]
    },
    {
      name: 'Serverless API Gateway',
      client: 'MicroServices Co.',
      duration: 'October 2023 - February 2024',
      technologies: ['AWS Lambda', 'API Gateway', 'Node.js'],
      responsibilities: [
        'Created AWS Lambda functions for business logic',
        'Configured API Gateway for routing and security',
        'Implemented microservices communication patterns',
        'Optimized Lambda performance and cold start times',
        'Set up monitoring and logging with CloudWatch'
      ]
    },
    {
      name: 'Message Queue System',
      client: 'EventDriven Systems',
      duration: 'April 2024 - August 2024',
      technologies: ['RabbitMQ', '.NET Core', 'Docker'],
      responsibilities: [
        'Set up RabbitMQ infrastructure and clusters',
        'Developed message producers and consumers in .NET Core',
        'Containerized applications with Docker',
        'Implemented error handling and dead letter queues',
        'Monitored message throughput and system health'
      ]
    },
    {
      name: 'Full-Stack Dashboard',
      client: 'DataViz Enterprises',
      duration: 'September 2024 - Present',
      technologies: ['Angular', 'ASP.NET Core', 'Azure', 'RabbitMQ', 'AWS'],
      responsibilities: [
        'Designed full-stack architecture with microservices',
        'Developed Angular frontend with data visualization',
        'Built ASP.NET Core APIs for data processing',
        'Integrated Azure and AWS cloud services',
        'Implemented RabbitMQ for event-driven communication'
      ]
    }
  ];
}
