# StayHub - Airbnb-Style Vacation Rental Website

StayHub is a full-featured vacation rental platform with React frontend and Flask backend, featuring Stripe payment integration.

## Project Structure

The project follows a modern, organized directory structure:

```
StayHub/
├── frontend/                   # React frontend
│   ├── public/                 # Public assets
│   │   └── index.html          # Entry HTML file
│   ├── src/                    # Source code
│   │   ├── components/         # React components
│   │   │   ├── admin/          # Admin-related components
│   │   │   ├── booking/        # Booking-related components
│   │   │   ├── layout/         # Layout components (Header, Footer)
│   │   │   └── properties/     # Property-related components
│   │   ├── contexts/           # React contexts
│   │   ├── data/               # Sample data and constants
│   │   ├── hooks/              # Custom React hooks
│   │   ├── styles/             # CSS and styling
│   │   ├── App.jsx             # Main App component
│   │   └── HomePage.jsx        # Home page component
│   ├── .env                    # Environment variables
│   ├── package.json            # Dependencies and scripts
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   ├── postcss.config.js       # PostCSS configuration
│   └── vite.config.js          # Vite build configuration
├── backend/                    # Flask backend
│   ├── database/               # SQLite database storage
│   ├── src/                    # Source code
│   │   ├── models/             # SQLAlchemy models
│   │   ├── routes/             # API routes
│   │   ├── services/           # Business logic services
│   │   └── utils/              # Utility functions
│   ├── tests/                  # Backend tests
│   ├── .env                    # Environment variables
│   ├── config.py               # Configuration settings
│   ├── main.py                 # Main application entry point
│   └── requirements.txt        # Python dependencies
└── README.md                   # Project documentation
```

## Setup Instructions

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd StayHub/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file with:
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_test_key
   ```

4. Start the development server:
   ```
   npm run dev
   ```

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd StayHub/backend
   ```

2. Create and activate a virtual environment:
   ```
   python -m venv venv
   source venv/bin/activate  # On Windows, use: venv\Scripts\activate
   ```

3. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

4. Create a `.env` file with:
   ```
   FLASK_APP=main.py
   FLASK_DEBUG=True
   SECRET_KEY=your-secret-key-change-in-production
   DATABASE_URL=sqlite:///database/app.db
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   CORS_ORIGIN=http://localhost:5173
   ```

5. Start the Flask server:
   ```
   flask run
   ```

## Features

- Property listings with detailed information and image galleries
- Search and filtering functionality
- Booking system with date selection and guest information
- Secure payments with Stripe integration
- Admin dashboard for property and booking management
- Responsive design for all device sizes
- Dark/light theme switching

## Testing

- Frontend: Run tests with `npm test`
- Backend: Run tests with `pytest`

## Technology Stack

- **Frontend**: React, React Router, Tailwind CSS, Vite
- **Backend**: Flask, SQLAlchemy, Flask-CORS
- **Database**: SQLite (development), PostgreSQL (production)
- **Payment**: Stripe API
- **Testing**: Jest, React Testing Library, pytest
