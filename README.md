# RCM Validation Engine - Frontend

A modern, full-stack RCM (Revenue Cycle Management) Validation Engine built with Next.js 15, TypeScript, and Tailwind CSS. This frontend application provides a secure, intuitive interface for claim validation against technical and medical rules.

## 🚀 Features

### **Core Functionality**
- **JWT Authentication** - Secure login/logout with token management
- **File Upload** - Drag & drop interface for claims data and rule PDFs
- **Real-time Validation** - Live progress tracking of claim processing
- **Interactive Dashboard** - Charts, tables, and export capabilities
- **Responsive Design** - Mobile-first approach with accessibility considerations

### **User Interface Components**
- **Waterfall Charts** - Claim counts and payment amounts by error type
- **Data Tables** - Paginated, filtered, searchable validation results
- **Progress Tracking** - Real-time status updates during validation
- **File Management** - Upload progress indicators and validation feedback
- **Export Capabilities** - CSV downloads of processed results

### **Technical Features**
- **TypeScript** - Full type safety throughout the application
- **Server-Side Rendering** - Optimized performance with Next.js 15
- **API Integration** - SWR-powered data fetching with caching
- **Error Handling** - Comprehensive user-friendly error management
- **Form Validation** - Client-side validation with proper feedback

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data Fetching**: SWR
- **Charts**: Chart.js with React Chart.js 2
- **File Upload**: React Dropzone
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Testing**: Jest + Testing Library

## 📋 Prerequisites

- **Node.js**: >= 18.0.0
- **npm/yarn/pnpm**: Latest version
- **Backend API**: RCM Validation Engine backend running

## 🚀 Quick Start

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd frontend
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your backend URL
   NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
   ```

3. **Development Server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000)

4. **Testing**
   ```bash
   npm test        # Run tests
   npm run test:watch  # Watch mode
   npm run lint   # Lint code
   npm run build  # Production build
   ```

## 🏗 Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Auth layout group
│   │   │   └── login/         # Login page
│   │   ├── dashboard/         # Main dashboard page
│   │   ├── globals.css        # Global styles
│   │   └── layout.tsx         # Root layout
│   ├── components/            # Reusable components
│   │   ├── ui/               # Base UI components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   └── ...           # Other UI primitives
│   │   ├── charts/           # Chart components
│   │   │   └── waterfall-chart.tsx
│   │   ├── data-table.tsx    # Advanced table component
│   │   ├── file-upload.tsx   # Drag-drop file upload
│   │   ├── validation-status.tsx # Real-time status
│   │   └── protected-route.tsx # Route protection
│   ├── lib/                  # Utilities and business logic
│   │   ├── api.ts            # API client utilities
│   │   ├── auth.tsx          # Authentication helpers
│   │   ├── export-utils.ts   # CSV export functionality
│   │   ├── utils.ts          # General utilities
│   │   └── __tests__/        # Unit tests for lib functions
│   ├── types/                # TypeScript type definitions
│   │   └── api.ts
│   └── components/__tests__/ # Component unit tests
├── __tests__/                # Integration tests
├── .github/workflows/        # CI/CD pipelines
├── public/                   # Static assets
└── package.json
```

## 🔧 Configuration

### **Environment Variables**
```env
# Required
NEXT_PUBLIC_API_URL=https://your-backend-api.com/api/v1

# Optional
NODE_ENV=development
```

### **Backend API Requirements**
The frontend expects the following API endpoints:
- `POST /api/v1/auth/token` - JWT authentication
- `GET /api/v1/validation/claims-validated` - Validation results
- `GET /api/v1/validation/results` - Chart metrics
- `POST /api/v1/validation/run` - Start validation
- `POST /api/v1/upload/` - File uploads (claims, rules)
- `GET /api/v1/validation/status/{task_id}` - Task status

## 🧪 Testing

The project includes comprehensive unit tests following SOLID principles:

### **Test Organization**
- **Utility Functions**: `src/lib/__tests__/` - Unit tests for helpers
- **Component Logic**: `src/components/__tests__/` - Component-specific tests
- **Integration**: `__tests__/` - End-to-end integration tests

### **Running Tests**
```bash
# All tests
npm test

# Watch mode
npm run test -- --watch

# Coverage report
npm run test -- --coverage
```

### **Test Philosophy**
Tests follow SOLID principles:
- **Single Responsibility**: One test file per functionality
- **Open-Closed**: Tests extensible for new features
- **DRY**: Shared test utilities and mocks
- **KISS**: Simple, clear test logic
- **12-Factor**: Environment-agnostic testing

## 🚀 Deployment

### **Vercel (Recommended)**
```bash
npm install -g vercel
vercel --prod
```

### **Manual Build**
```bash
npm run build
npm run start
```

### **Docker**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📚 Documentation

- **[User Journey](USERJOURNEY.md)** - User experience walkthrough
- **[Implementation Plan](PLAN.md)** - Technical design decisions
- **[Contributing](CONTRIBUTING.md)** - Development guidelines

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines and contribution workflows.

## 📄 License

This project is part of the HUMAEIN RCM Validation Engine case study submission.

---

**Built with ❤️ for the HUMAEIN Full-Stack Developer position**
