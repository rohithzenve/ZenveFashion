# Zenve Fashion – E-commerce Platform

# 0. Project Execution – Run Commands

The following commands are used to start the Zenve Fashion E-commerce Platform after completing the initial software installation and configuration.

## 0.1 Frontend – React + Vite

Open Terminal 1:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## 0.2 Backend – Java + Spring Boot + Maven

Open Terminal 2:

```bash
mvn spring-boot:run
```
Backend URL: `http://localhost:8080`

## 0.3 Database – MySQL

Ensure MySQL Server is running.

Verify database credentials and connection settings in the backend configuration before starting Spring Boot.


## 0.4 Local Development – Quick Reference

| Component | Command | Port |
|---|---|---|
| Frontend | `npm run dev` | 5173 |
| Backend | `mvn spring-boot:run` | 8080 |
| MySQL | Start MySQL service | 3306 |
| Nginx | `sudo systemctl start nginx` | 80 |

**Important:** Run frontend and backend in separate terminals. Ensure MySQL is running before starting the backend. Nginx is required only for the configured deployment environment, not normal local development.


## 1. Project Overview

| Details | Information |
|---|---|
| Project Name | Zenve Fashion E-commerce Website |
| Team | Team B |
| Overall Project Lead | Rohith |
| Integration Lead | Rohith |
| Backend Lead | Sharmila Palanivel |
| Reference Website | https://zenvefashion.com/ |

### Project Objectives

- Develop a modern and professional e-commerce platform.
- Provide responsive UI/UX across desktop, tablet and mobile.
- Implement reusable frontend and backend modules.
- Integrate secure authentication and payment processing.
- Build scalable APIs and optimized database operations.
- Design architecture for a projected 3 lakh users, subject to load testing.

---

## 2. Team Structure

The project is divided into two dedicated teams: Frontend and Backend.

### 2.1 Frontend Team

| Member | Role | Responsibilities |
|---|---|---|
| Rohith | Overall Project Lead & Integration Lead | Architecture, shared components, API integration and project coordination |
| Chandrasoodan | Frontend Developer | Product catalogue, product listing, search, filters and product details |
| Pionia | Frontend Developer | Homepage, collections, showroom and UI/UX |

### 2.2 Backend Team

| Member | Role | Responsibilities |
|---|---|---|
| Sharmila Palanivel | Backend Lead | Backend architecture, product details, variations, inventory and stock management |
| Muralli | Backend Developer | Authentication, customer management and orders |
| Hariharan | Backend Developer | Product catalogue, categories, search, cart, checkout and payments |

### Leave Information

**JaySurya:** On leave for one week. No development tasks are assigned during this period.

---

## 3. Individual Responsibilities

### 3.1 Rohith – Overall Project Lead & Integration Lead

**Primary Responsibility: Frontend Architecture & Project Integration**

- Define overall project architecture.
- Establish frontend folder structure and coding standards.
- Develop reusable components and common layouts.
- Configure application routing.
- Establish common API service structure.
- Coordinate frontend and backend development.
- Integrate frontend with backend APIs.
- Review frontend code.
- Manage Git integration and merge conflicts.
- Perform end-to-end testing.
- Monitor project progress and resolve technical blockers.

### 3.2 Chandrasoodan – Frontend Developer

**Module: Product Discovery & Catalogue UI**

- Develop product listing pages.
- Develop product cards.
- Implement product category navigation.
- Implement People, Pets and Twin categories.
- Develop search functionality.
- Implement product filtering and sorting.
- Develop product details UI.
- Implement product image gallery.
- Implement size and colour selection.
- Display inventory availability.

### 3.3 Pionia – Frontend Developer

**Module: Homepage & Brand Experience**

- Develop homepage.
- Implement hero sections and promotional banners.
- Develop featured products.
- Implement People, Pets and Twin collections.
- Develop interactive showroom UI.
- Develop journal/blog section.
- Implement responsive layouts.
- Maintain visual consistency and brand identity.
- Implement animations and UI interactions.

### 3.4 Sharmila Palanivel – Backend Lead

**Module: Product Details, Variations & Inventory**

- Establish backend architecture.
- Design product-related database models.
- Develop product details APIs.
- Implement product size and colour variations.
- Develop inventory management APIs.
- Implement stock availability and updates.
- Implement product variation management.
- Develop stock validation logic.
- Handle inventory-related business logic.
- Review backend code.
- Coordinate backend development.
- Maintain backend coding standards.
- Coordinate backend API integration with Rohith.

### 3.5 Muralli – Backend Developer

**Module: Authentication, Customer Management & Orders**

- Develop customer registration and login APIs.
- Implement authentication and authorization.
- Develop customer profile APIs.
- Implement address management APIs.
- Develop customer management functionality.
- Implement order creation APIs.
- Develop order history APIs.
- Implement order status management.
- Develop order tracking APIs.
- Implement proper request validation.
- Handle authentication and order-related exceptions.

### 3.6 Hariharan – Backend Developer

**Module: Product Catalogue, Cart & Payments**

- Develop product CRUD APIs.
- Implement product category APIs.
- Develop product listing APIs.
- Implement search and filtering.
- Implement sorting and pagination.
- Develop shopping cart APIs.
- Implement add, remove and update cart items.
- Develop price calculation logic.
- Implement coupon validation.
- Develop checkout APIs.
- Integrate payment gateway in test mode.
- Handle payment success and failure responses.
- Implement order checkout processing.

---

## 4. Frontend & Backend Module Mapping

| Module | Frontend Owner | Backend Owner |
|---|---|---|
| Homepage | Pionia | Hariharan – Catalogue data |
| Collections | Pionia | Hariharan |
| Product Catalogue | Chandrasoodan | Hariharan |
| Product Categories | Chandrasoodan | Hariharan |
| Search & Filters | Chandrasoodan | Hariharan |
| Product Details | Chandrasoodan | Sharmila |
| Product Variations | Chandrasoodan | Sharmila |
| Inventory Availability | Chandrasoodan | Sharmila |
| Authentication | Rohith | Muralli |
| Customer Profile | Rohith | Muralli |
| Orders & Tracking | Rohith | Muralli |
| Cart & Checkout | Rohith – Integration | Hariharan |
| Payment Integration | Rohith – Integration | Hariharan |

---

## 5. Project Features

### Customer-Facing Features

- Modern homepage and responsive navigation.
- People, Pets and Twin collections.
- Product listing and category navigation.
- Advanced product search and filters.
- Product details and variations.
- Product image gallery.
- Shopping cart.
- Checkout.
- Payment gateway integration.
- Customer registration and login.
- Customer profile management.
- Order history and tracking.
- Offers, coupons and promotional banners.

### Admin Features

- Product management.
- Category management.
- Inventory management.
- Stock updates.
- Customer management.
- Order management.
- Coupon and discount management.
- Sales and order overview.

---

## 6. Technical Requirements

### Frontend

- React 19+
- JavaScript / TypeScript
- Tailwind CSS
- React Router
- Context API / Custom Hooks
- Reusable component architecture

### Backend

- Java
- springboot Framework
- mysql
- REST API architecture
- Authentication and authorization
- Database indexing and query optimization

### Infrastructure & Scalability

- Nginx or equivalent load balancer.
- Horizontal server scaling.
- CDN for static assets and images.
- Redis caching.
- Database connection pooling.
- Background job processing.
- Application monitoring.
- Load testing and stress testing.

**Scalability Target:** Architecture designed for approximately 3 lakh users. Actual concurrent-user capacity must be verified through performance testing.

---

## 7. Development & Integration Guidelines

### Frontend Team

1. Follow reusable component architecture.
2. Maintain consistent UI/UX.
3. Implement loading and error states.
4. Use proper React hooks.
5. Keep API logic separate from UI components.
6. Validate user inputs.
7. Ensure responsive design.
8. Follow agreed API contracts.

### Backend Team

1. Follow modular backend architecture.
2. Maintain consistent API response formats.
3. Implement proper serializers and validation.
4. Use centralized exception handling.
5. Implement authentication and authorization.
6. Optimize database queries.
7. Validate API endpoints before integration.
8. Document API request and response structures.

### Integration Guidelines

1. Backend developers must share API contracts with frontend developers.
2. Frontend developers can use mock data until APIs are ready.
3. Both teams must agree on request and response structures.
4. Each module must be tested independently.
5. Rohith coordinates overall frontend/backend integration.
6. Sharmila coordinates backend development and API delivery.
7. All members must push code regularly.

---

## 8. Project Timeline

| Date | Milestone |
|---|---|
| December 14, 2026 | Team allocation and architecture |
| December 15, 2026 | Database design, API contracts and UI structure |
| December 16, 2026 | Core module development |
| December 17, 2026 | API integration and testing |
| December 18, 2026 | Friday evening project review |
| December 19, 2026 | Saturday final submission |

---


## 9. Final Deliverables

- Complete frontend application.
- Backend REST APIs.
- Database schema and migrations.
- Frontend/backend integration.
- Authentication and customer management.
- Product catalogue and inventory.
- Cart and checkout workflow.
- Payment integration in test mode.
- Admin management functionality.
- Responsive UI.
- Functional testing report.
- Project documentation.

---

## 10. Project Leadership & Ownership

**Overall Project Lead & Integration Lead:** Rohith

**Backend Lead:** Sharmila Palanivel

**Frontend Team:** Rohith, Chandrasoodan and Pionia.

**Backend Team:** Sharmila Palanivel, Muralli and Hariharan.

Both teams are responsible for completing their assigned modules, maintaining code quality and coordinating with each other to achieve the project milestones.

---

**Project:** Zenve Fashion E-commerce Website  
**Team:** Team B  
**Review Date:** December 18, 2026  
**Final Submission:** December 19, 2026
