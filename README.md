# ReceiptAnalyzer Service

A full-stack application for automated receipt data extraction. This project leverages the **Groq API** (Llama 4 Scout model) for high-performance visual document processing.



## Features

- **High-Accuracy Extraction**: Utilizes Llama 4 Scout Vision for precise document analysis.
- **Structured Output**: Validates and transforms visual data into structured JSON.
- **Human-in-the-Loop**: Read-only verification with manual override/edit capabilities.
- **In-Memory Persistence**: Local session history for processed documents.

## Technical Architecture

### Backend
- Node.js & Express
- TypeScript
- Multer for file processing
- Groq SDK for AI integration
- Zod for schema validation

### Frontend
- React (Vite)
- Framer Motion for UI transitions
- Lucide React for iconography
- Modular Component Architecture

## Setup Instructions

1. **Environment Configuration**:
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=3001
   GROQ_API_KEY=your_api_key
   ```

2. **Dependencies**:
   ```bash
   # From root
   npm run install-all
   ```

3. **Development Mode**:
   ```bash
   npm run dev
   ```

## Development Standards
- TypeScript for type safety.
- Separation of concerns between services, models, and controllers.
- Minimalist, professional UI design.
