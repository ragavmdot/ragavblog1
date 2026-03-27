import { Component } from '@angular/core';

@Component({
  selector: 'app-blogs',
  templateUrl: './blogs.component.html',
  styleUrls: ['./blogs.component.css']
})
export class BlogsComponent {
  selectedBlog: any = null;

  blogs = [
    {
      title: 'Getting Started with Angular 15',
      date: 'January 15, 2024',
      summary: 'A comprehensive guide to building modern web applications.',
      content: 'Angular 15 introduces several new features and improvements. This guide covers everything from setting up your development environment to deploying your first application. We\'ll explore components, services, routing, and more.'
    },
    {
      title: 'ASP.NET Core Best Practices',
      date: 'February 20, 2024',
      summary: 'Essential tips for building robust APIs.',
      content: 'Building APIs with ASP.NET Core requires attention to security, performance, and maintainability. This post covers best practices for authentication, error handling, logging, and testing.'
    },
    {
      title: 'Cloud Deployment Strategies',
      date: 'March 10, 2024',
      summary: 'Deploying applications on Azure and AWS.',
      content: 'Cloud deployment offers scalability and reliability. Learn about different strategies for deploying applications on Azure and AWS, including containerization, serverless, and traditional VM approaches.'
    },
    {
      title: 'Microservices with RabbitMQ',
      date: 'April 5, 2024',
      summary: 'Building event-driven architectures.',
      content: 'Microservices architecture enables scalable and maintainable systems. This post explores using RabbitMQ for message queuing in event-driven microservices, including patterns and best practices.'
    },
    {
      title: 'Azure Functions Deep Dive',
      date: 'May 12, 2024',
      summary: 'Serverless computing with Azure Functions.',
      content: 'Azure Functions provide a serverless compute service. Dive deep into creating, deploying, and monitoring functions, with examples of triggers, bindings, and integration patterns.'
    },
    {
      title: 'AWS Lambda Best Practices',
      date: 'June 18, 2024',
      summary: 'Optimizing serverless functions on AWS.',
      content: 'AWS Lambda allows running code without managing servers. This guide covers optimization techniques, monitoring, security, and cost management for Lambda functions.'
    }
  ];

  selectBlog(blog: any) {
    this.selectedBlog = blog;
  }

  backToBlogs() {
    this.selectedBlog = null;
  }
}
