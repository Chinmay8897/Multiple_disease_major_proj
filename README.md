# Multiple Disease Prediction System

A comprehensive full-stack web application that leverages machine learning to predict the likelihood of **Diabetes**, **Heart Disease**, and **Liver Disease** based on clinical parameters. The system also includes an AI-powered medical chatbot for health-related queries.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)
![Python](https://img.shields.io/badge/python-%3E%3D3.11-blue)

## 🎯 Features

- **🏥 Multi-Disease Prediction**: Predict risk for three major diseases:
  - Diabetes (based on glucose, BMI, age, pregnancies, etc.)
  - Heart Disease (based on age, cholesterol, blood pressure, etc.)
  - Liver Disease (based on bilirubin, proteins, enzymes, etc.)

- **🤖 AI Medical Chatbot**: Powered by Google Gemini, provides answers to health-related queries with appropriate medical disclaimers

- **💾 Prediction History**: All predictions are stored (when database is configured) for future reference

- **🎨 Modern UI**:
  - Clean, clinical-themed interface
  - Dark/Light mode support
  - Responsive design with sidebar navigation
  - Built with shadcn/ui components

- **🔒 Type-Safe**: Full TypeScript implementation with Zod validation for both frontend and backend

- **⚡ Fast Development**: Hot Module Replacement (HMR) with Vite for instant feedback

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** - Fast build tool and dev server
- **Wouter** - Lightweight client-side routing
- **TanStack Query** - Server state management
- **shadcn/ui** - Modern UI components (Radix UI + Tailwind CSS)
- **React Hook Form** + **Zod** - Form handling and validation
- **Tailwind CSS** - Utility-first styling

### Backend
- **Node.js** + **Express.js** - Server framework
- **TypeScript** - Type safety
- **Drizzle ORM** - Database ORM
- **PostgreSQL** - Primary database (optional for local dev)
- **Zod** - Runtime validation
- **Google Gemini AI** - Chatbot intelligence

### Machine Learning
- **Python 3.11+**
- **scikit-learn** - ML algorithms
- **XGBoost** - Gradient boosting
- **NumPy** + **Pandas** - Data processing
- **Joblib** - Model serialization

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20 or higher)
- **npm** or **yarn**
- **Python** (3.11 or higher)
- **PostgreSQL** (optional - app can run without it in development)
- **Google Gemini API Key** (optional - for chatbot functionality)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Multiple_disease_major_proj-main/Multiple_disease_major_proj-main
```

### 2. Install Node.js Dependencies

```bash
npm install
```

### 3. Install Python Dependencies

Using pip:
```bash
pip install -r requirements.txt
```

Or using uv (recommended):
```bash
uv sync
```

The required Python packages are defined in `pyproject.toml`:
- numpy
- pandas
- scikit-learn
- xgboost
- joblib
- flask
- pydantic
- pytest
- requests

### 4. Environment Variables (Optional)

Create a `.env` file in the project root (optional):

```env
# Optional - Database connection (app works without it in dev mode)
DATABASE_URL=postgresql://username:password@localhost:5432/disease_prediction

# Optional - For chatbot functionality
GOOGLE_API_KEY=your_google_gemini_api_key

# Optional - Replit AI Integrations (if using Replit)
AI_INTEGRATIONS_GEMINI_API_KEY=your_key
AI_INTEGRATIONS_GEMINI_BASE_URL=https://api.replit.com

# Server port (defaults to 5000)
PORT=5000

# Environment
NODE_ENV=development
```

**Important Notes:**
- The application will run **without a database** in development mode using in-memory storage
- The chatbot requires `GOOGLE_API_KEY` to function
- Predictions will not be persisted without a database connection

## 🏃‍♂️ Running the Application

### Development Mode

#### Option 1: Using npm scripts (Linux/Mac)

```bash
npm run dev
```

#### Option 2: Using manual commands (Windows)

Since the npm scripts use Unix-style environment variables, Windows users should run:

```bash
set NODE_ENV=development && npx tsx server/index.ts
```

The development server will start on **http://localhost:5000** (or the port specified in your environment variables).

### Production Mode

1. **Build the application:**

```bash
npm run build
```

2. **Start the production server:**

```bash
npm start
```

## 🌐 Accessing the Application

Once the server is running, open your browser and navigate to:

```
http://localhost:5000
```

You'll see the home page with navigation to:
- **Home** (`/`) - Landing page with overview
- **Diabetes Prediction** (`/diabetes`) - Diabetes risk assessment form
- **Heart Disease Prediction** (`/heart`) - Heart disease risk assessment form
- **Liver Disease Prediction** (`/liver`) - Liver disease risk assessment form

Each prediction form accepts clinical parameters and returns:
- **Prediction**: Positive or Negative
- **Confidence**: Probability score (0-1)
- **Model**: The ML algorithm used
- **Model Version**: Version identifier

## 📡 API Endpoints

### Prediction Endpoints

#### Diabetes Prediction
```http
POST /api/predict/diabetes
Content-Type: application/json

{
  "pregnancies": 2,
  "glucose": 120,
  "bloodPressure": 80,
  "skinThickness": 20,
  "insulin": 100,
  "bmi": 25.5,
  "diabetesPedigreeFunction": 0.5,
  "age": 35
}
```

#### Heart Disease Prediction
```http
POST /api/predict/heart
Content-Type: application/json

{
  "age": 55,
  "sex": 1,
  "cp": 3,
  "trestbps": 140,
  "chol": 250,
  "fbs": 0,
  "restecg": 1,
  "thalach": 150,
  "exang": 0,
  "oldpeak": 2.5,
  "slope": 2,
  "ca": 0,
  "thal": 2
}
```

#### Liver Disease Prediction
```http
POST /api/predict/liver
Content-Type: application/json

{
  "age": 45,
  "gender": 1,
  "totalBilirubin": 0.9,
  "directBilirubin": 0.3,
  "alkalinePhosphatase": 200,
  "alanineAminotransferase": 30,
  "aspartateAminotransferase": 35,
  "totalProteins": 7.0,
  "albumin": 4.0,
  "albuminGlobulinRatio": 1.2
}
```

### Chatbot Endpoint
```http
POST /api/chat
Content-Type: application/json

{
  "role": "user",
  "content": "What are the symptoms of diabetes?"
}
```

## 📁 Project Structure

```
Multiple_disease_major_proj-main/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── ui/           # shadcn/ui components
│   │   │   ├── AppSidebar.tsx
│   │   │   ├── MedicalChatbot.tsx
│   │   │   └── ResultCard.tsx
│   │   ├── pages/            # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── Diabetes.tsx
│   │   │   ├── Heart.tsx
│   │   │   └── Liver.tsx
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utilities
│   │   └── main.tsx          # Entry point
│   └── index.html
│
├── server/                    # Backend Express server
│   ├── index.ts              # Main server file
│   ├── routes.ts             # API route handlers
│   ├── db.ts                 # Database connection
│   ├── storage.ts            # Storage layer (DB/in-memory)
│   ├── vite.ts               # Vite dev server integration
│   └── replit_integrations/  # Replit AI integrations
│
├── python/                    # Python ML predictor
│   └── predictor.py          # ML prediction engine
│
├── shared/                    # Shared TypeScript code
│   ├── schema.ts             # Database schemas & Zod validation
│   ├── routes.ts             # API contract definitions
│   └── models/               # Data models
│
├── tests/                     # Test files
├── package.json              # Node dependencies
├── pyproject.toml            # Python dependencies
├── tsconfig.json             # TypeScript config
├── vite.config.ts            # Vite config
├── tailwind.config.ts        # Tailwind config
└── drizzle.config.ts         # Database ORM config
```

## 🔧 Development

### Type Checking

```bash
npm run check
```

### Database Schema Push

If you have PostgreSQL configured:

```bash
npm run db:push
```

This pushes the Drizzle schema to your PostgreSQL database.

### Adding New UI Components

This project uses [shadcn/ui](https://ui.shadcn.com/). To add new components:

```bash
npx shadcn-ui@latest add <component-name>
```

## 🧪 Testing

Run Python tests for the prediction endpoints:

```bash
pytest tests/
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Current Implementation Status

### ML Models
The current implementation uses **baseline heuristic risk scoring** with sigmoid functions. The architecture is designed to support:
- ✅ Gradient Boosting (baseline)
- 🔄 XGBoost (planned)
- 🔄 SVM (planned)

To integrate trained models:
1. Train your models using scikit-learn/XGBoost
2. Save model artifacts using joblib
3. Update `python/predictor.py` to load and use the models

### Database
- The app gracefully handles missing database configuration
- In-memory storage is used as fallback
- Predictions and chat history are **not persisted** without a database

## ⚠️ Important Notes

### Windows Users
The npm scripts in `package.json` use Unix-style environment variable syntax (`NODE_ENV=development`). Windows users should use:

```bash
set NODE_ENV=development && npx tsx server/index.ts
```

Or modify the npm scripts to use `cross-env`:

```bash
npm install -D cross-env
```

Then update scripts in `package.json`:
```json
"dev": "cross-env NODE_ENV=development tsx server/index.ts"
```

### Python Executable
The server spawns Python using `python3` command. On Windows, ensure:
- Python is added to PATH
- The command `python3` works (or modify `server/routes.ts` to use `python`)

## 🎓 Academic Context

This project is designed as a **final-year engineering project** demonstrating:
- Full-stack web development
- Machine learning integration
- Database design and ORM usage
- API design and validation
- Modern frontend frameworks
- Type-safe development practices
- Industry-standard architecture patterns

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Radix UI](https://www.radix-ui.com/) for accessible component primitives
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Google Gemini](https://ai.google.dev/) for AI capabilities
- [Drizzle ORM](https://orm.drizzle.team/) for database management

## 📞 Support

For issues and questions:
1. Check existing issues in the repository
2. Create a new issue with detailed description
3. Include error messages and environment details

---

**Made with ❤️ for healthcare and machine learning**
