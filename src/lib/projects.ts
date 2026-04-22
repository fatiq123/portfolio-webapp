import { Project } from '@/types'

export const projects: Project[] = [
  {
    slug: 'spring-boot-azure-functions',
    name: 'Spring Boot Azure Functions App',
    shortDescription:
      'Media processing with Azure AI — image analysis, OCR, face detection via serverless functions.',
    fullDescription:
      'A comprehensive media processing application enabling users to upload, process, and analyze media files using Azure cloud AI services. The multi-module architecture separates a common library, Azure Functions, and a Spring Boot web app. Processing is fully asynchronous — blob, queue, HTTP, and timer triggers handle thumbnail generation, watermarking, resizing, filtering, compression, and audio extraction.',
    techStack: [
      'Java 17',
      'Spring Boot',
      'Azure Functions',
      'Azure Storage',
      'Azure Cognitive Services',
      'Azure OpenAI',
      'Thymeleaf',
      'Bootstrap',
      'Maven',
    ],
    features: [
      'Multi-module architecture (common library, functions, web app)',
      'Blob, queue, HTTP, and timer triggers for async processing',
      'AI-powered image analysis, face detection, object recognition, and OCR',
      'Content moderation via Azure Cognitive Services',
      'Responsive gallery interface with batch uploads',
      'Thumbnail generation, watermarking, resizing, and compression',
    ],
    githubUrl: 'https://github.com/fatiq123/Spring-Boot-Azure-Functions-App',
    category: 'Java · Spring Boot · Azure',
  },
  {
    slug: 'springboot-blog-application',
    name: 'SpringBoot Blog Application',
    shortDescription:
      'Secure blog REST API with JWT auth, role-based access, Swagger docs, and AWS deployment.',
    fullDescription:
      'A production-ready blog platform REST API built with Spring Boot. Implements JWT authentication with 7-day token expiration, role-based access control distinguishing ADMIN and USER privileges, full CRUD for posts with pagination and category filtering, and input validation on all endpoints. Includes Swagger UI for API exploration and multi-environment configuration for dev, QA, and production. Deployed on AWS Elastic Beanstalk with RDS.',
    techStack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT',
      'JPA / Hibernate',
      'MySQL',
      'Swagger / OpenAPI',
      'AWS Elastic Beanstalk',
      'AWS RDS',
      'Maven',
    ],
    features: [
      'JWT authentication with 7-day token expiration',
      'Role-based access control (ADMIN / USER)',
      'Full CRUD for posts with pagination and sorting',
      'Category-based post filtering',
      'Global exception handling and input validation',
      'Swagger UI integration for API exploration',
      'Multi-environment config (dev, QA, production)',
      'AWS Elastic Beanstalk + RDS deployment',
    ],
    githubUrl: 'https://github.com/fatiq123/SpringBoot-Blog-Appication',
    category: 'Java · Spring Security · JWT',
  },
  {
    slug: 'plant-disease-detection',
    name: 'Plant Disease Detection',
    shortDescription:
      'Deep learning CNN model classifying 39 plant diseases, deployed as a Flask web app with real-time prediction.',
    fullDescription:
      'A deep learning model built with PyTorch and Convolutional Neural Networks to classify plant leaf images into 39 disease categories, trained on the PlantVillage dataset. The model was deployed as a web application using Flask, enabling real-time image upload and disease prediction through a browser interface. Covers the full ML pipeline end-to-end: data preparation, model training, evaluation, and production deployment.',
    techStack: ['Python', 'PyTorch', 'CNN', 'Flask', 'PlantVillage Dataset'],
    features: [
      'CNN model trained on PlantVillage dataset with 39 disease categories',
      'Real-time image upload and disease prediction via browser',
      'Flask web interface for model serving',
      'Full ML pipeline: data prep, training, evaluation, deployment',
      'PyTorch model with Convolutional Neural Network architecture',
    ],
    githubUrl: 'https://github.com/fatiq123/Plant-Disease-Detection',
    category: 'Python · PyTorch · Flask',
  },
  {
    slug: 'quiz-app-kotlin',
    name: 'QuizApp (Kotlin)',
    shortDescription:
      'Native Android quiz app with Firebase authentication and phpMyAdmin backend.',
    fullDescription:
      'A native Android quiz application built with Kotlin. Users register and log in via Firebase Authentication. Quiz questions and results are managed through a phpMyAdmin/MySQL backend. The app demonstrates OOP principles, Firebase integration, and Android UI design.',
    techStack: ['Kotlin', 'Android', 'Firebase Authentication', 'phpMyAdmin', 'MySQL', 'XML'],
    features: [
      'Firebase Authentication (register / login)',
      'Quiz question management via phpMyAdmin backend',
      'Score tracking and result display',
      'Native Android UI with XML layouts',
      'OOP architecture with Kotlin',
    ],
    githubUrl: 'https://github.com/fatiq123/QuizAppKotlin',
    category: 'Kotlin · Firebase · Android',
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
