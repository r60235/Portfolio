import { 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaDatabase, 
  FaCode, 
  FaJava, 
  FaGitAlt,
  FaLock,
  FaShieldAlt
} from 'react-icons/fa';
import { 
  SiSpringboot,
  SiSpring,
  SiHibernate,
  SiSpringsecurity,
  SiMongodb, 
  SiPostgresql, 
  SiExpress, 
  SiBootstrap,
  SiVercel,
  SiApachemaven,
  SiPostman,
  SiSwagger,
  SiIntellijidea
} from 'react-icons/si';
import { DiDatabase } from 'react-icons/di';

export const technologies = [
  // MERN Stack - Frontend
  {
    id: 'react',
    name: 'React',
    icon: FaReact
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    icon: SiBootstrap
  },
  
  // MERN Stack - Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    icon: FaNodeJs
  },
  {
    id: 'express',
    name: 'Express',
    icon: SiExpress
  },
  
  // MERN Stack - Database
  {
    id: 'mongodb',
    name: 'MongoDB',
    icon: SiMongodb
  },
  
  // RESTful APIs & Auth
  {
    id: 'restful',
    name: 'RESTful APIs',
    icon: FaCode
  },
  {
    id: 'oauth',
    name: 'OAuth2/JWT',
    icon: FaLock
  },
  
  // Java & Spring Ecosystem
  {
    id: 'java',
    name: 'Java 11',
    icon: FaJava
  },
  {
    id: 'springboot',
    name: 'Spring Boot 3',
    icon: SiSpringboot
  },
  {
    id: 'springmvc',
    name: 'Spring MVC',
    icon: SiSpring
  },
  {
    id: 'springdata',
    name: 'Spring Data JPA',
    icon: SiSpring
  },
  {
    id: 'hibernate',
    name: 'Hibernate',
    icon: SiHibernate
  },
  {
    id: 'springsecurity',
    name: 'Spring Security 6',
    icon: SiSpringsecurity
  },
  {
    id: 'springcloud',
    name: 'Spring Cloud',
    icon: SiSpring
  },
  
  // Architecture & Patterns
  {
    id: 'microservices',
    name: 'Microservices',
    icon: DiDatabase
  },
  
  // Databases
  {
    id: 'sql',
    name: 'SQL',
    icon: FaDatabase
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    icon: SiPostgresql
  },
  
  // Other Languages
  {
    id: 'python',
    name: 'Python',
    icon: FaPython
  },
  
  // Build & Version Control
  {
    id: 'maven',
    name: 'Maven',
    icon: SiApachemaven
  },
  {
    id: 'git',
    name: 'Git',
    icon: FaGitAlt
  },
  
  // Testing
  {
    id: 'junit',
    name: 'JUnit 5',
    icon: FaShieldAlt
  },
  {
    id: 'mockito',
    name: 'Mockito',
    icon: FaCode
  },
  
  // API Tools
  {
    id: 'swagger',
    name: 'Swagger',
    icon: SiSwagger
  },
  {
    id: 'postman',
    name: 'Postman',
    icon: SiPostman
  },
  
  // DevOps & Deployment
  {
    id: 'cicd',
    name: 'CI/CD',
    icon: DiDatabase
  },
  {
    id: 'vercel',
    name: 'Vercel',
    icon: SiVercel
  },
  
  // IDEs
  {
    id: 'vscode',
    name: 'VS Code',
    icon: FaCode
  },
  {
    id: 'intellij',
    name: 'IntelliJ IDEA',
    icon: SiIntellijidea
  }
];
