# AI Real-Time Chat Application

## Overview

This project is a real-time chat application built using Next.js, Node.js, Express, and Socket.IO. It allows users to authenticate using Google OAuth, exchange messages in real time, receive AI-powered reply suggestions, and access premium features through Razorpay payment integration.

## Features

### User Authentication

* Google OAuth Login
* User profile information after login

### Real-Time Messaging

* Real-time communication using Socket.IO
* Instant message delivery between connected users

### AI Reply Suggestions

* Suggest reply feature for chat messages
* Backend API integration for AI responses
* Click-to-use suggestions

### Payment Integration

* Razorpay payment gateway integration
* Premium feature access after payment

### Real-Time Updates

* Instant UI updates using Socket.IO
* Premium status update without page refresh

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

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd ai-realtime-chat
```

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
POST /api/ai/suggest
```

### Create Payment Order

```http
POST /api/ai/create-order
```

## Gemini AI Integration Note

The application structure supports Gemini AI integration for generating reply suggestions.

During development, Gemini API integration was implemented. However, the Google Cloud project used for testing had no available API quota, which resulted in quota limit errors. To ensure uninterrupted application functionality and complete the assignment within the given timeline, a fallback reply suggestion mechanism was implemented.

The project can be connected to Gemini AI by updating the API credentials and enabling the required API quota.

## Future Enhancements

* Multiple chat rooms
* Chat history persistence
* User online/offline status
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
* Real-Time Updates
* Deployment Ready Architecture

## Author

Ritika Kumari
