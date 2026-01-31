# 🚀 TaskFlow Pro - Modern Task Management Dashboard

TaskFlow Pro is a high-performance, reactive task management dashboard built with **Angular 19**. It features a clean Kanban-style interface, real-time analytics, and advanced filtering capabilities.

## ✨ Key Features

- **📊 Advanced Analytics**: Real-time task distribution visualization using Chart.js.
- **📋 Kanban Board**: Manage tasks through different statuses (To Do, In Progress, Done).
- **🔍 Smart Filtering**: Filter tasks by status, priority, or instant search.
- **⚡ Reactive Architecture**: Built using Angular Signals and the new `resource()` API for optimal performance.
- **🎨 Modern UI/UX**: Styled with SCSS and Tailwind CSS for a professional look and feel.

## 🛠️ Tech Stack

- **Framework**: [Angular 19](https://angular.io/) (Signals, Outputs, Inputs).
- **Styling**: SCSS (BEM methodology) & Tailwind CSS.
- **Components**: Angular Material.
- **Charts**: ng2-charts (Chart.js).
- **Icons**: Material Symbols.

## 📂 Project Structure

```text
src/app/
├── core/             # Services, Models, and Interceptors
├── features/         # Main business logic
│   ├── dashboard/    # Dashboard page and specific components
│   └── tasks/        # Task management logic and filters
├── shared/           # Reusable UI components (StatCards, Buttons)
└── theme/            # Global styles and SCSS variables