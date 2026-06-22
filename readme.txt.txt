# AI Real-Time Chat Application

## Overview

AI Real-Time Chat is a full-stack web application that enables users to communicate in real time. The application includes Google authentication, real-time messaging using Socket.IO, AI-powered reply suggestions, and Razorpay payment integration for premium feature access.

## Features

### Authentication

* Google OAuth Login
* User profile display after login

### Real-Time Chat

* Single chat room
* Instant message delivery using Socket.IO
* Real-time communication between connected users

### AI Reply Suggestions

* Suggest reply functionality
* Backend API integration for generating responses
* Click-to-use reply suggestions

### Payment Integration

* Razorpay checkout integration
* Premium feature access after successful payment

### Real-Time Updates

* Premium status updates without page refresh
* Socket.IO based event handling

## Technology Stack

### Frontend

* Next.js
* TypeScript
* Axios
* Socket.IO Client
* Google OAuth

### Backend

* Node.js
* Express.js
* Socket.IO
* Razorpay

## Project Structure

```text
ai-realtime-chat
│
├── frontend
│
├── backend
│
└── README.md
```

## Installation

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:3000
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

## Environment Variables

### Frontend (.env.local)

```env
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
```

### Backend (.env)

```env
PORT=5000

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

## API Endpoints

### AI Suggestion

```http
POST /api/suggest
```

### Create Payment Order

```http
POST /api/create-order
```

## Gemini AI Integration Note

The application architecture supports Gemini AI integration for generating reply suggestions.

During development, Gemini API integration was implemented successfully. However, the Google project used for testing had no available API quota, which resulted in quota-exceeded responses from the Gemini service.

To keep the application functional and complete the assignment within the given timeline, a fallback reply suggestion mechanism was implemented. The backend structure is ready for direct Gemini integration by updating the API key and enabling the required quota.

## Future Improvements

* Multiple chat rooms
* Chat history persistence
* User presence indicators
* Read receipts
* Full Gemini AI integration
* Premium user dashboard

## Deployment

Frontend: Vercel

Backend: Render

## Assignment Requirements Covered

* Google OAuth Authentication
* Real-Time Chat using Socket.IO
* AI Reply Suggestion Feature
* Razorpay Payment Integration
* Premium Feature Access
* Real-Time UI Updates
* Deployment Ready Architecture

## Author
