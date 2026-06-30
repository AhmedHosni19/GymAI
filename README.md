# 🏋️ GymAI - AI-Powered Gym Management App

A full-stack fitness management application with AI coaching capabilities.

## 🚀 Tech Stack

### Backend
- **ASP.NET Core 10** - Web API
- **Entity Framework Core** - ORM
- **SQL Server** - Database (Docker)
- **JWT Authentication** - Secure auth
- **Groq AI** - AI coaching (Llama 3.3 70B)

### Frontend
- **Angular 21** - Standalone components
- **TypeScript** - Type-safe code
- **Signals** - Reactive state management
- **Responsive CSS** - Modern UI

## 📦 Features

- 🔐 **User Authentication** - Register/Login with JWT
- 📊 **Dashboard** - Stats overview (workouts, calories, activity)
- 💪 **Workout Tracker** - Log exercises, sets, reps, weight
- 🥗 **Meal Tracker** - Track food with macros (calories, protein, carbs, fat)
- 🤖 **AI Coach** - Chat with AI for fitness & nutrition advice
- 📱 **Responsive Design** - Works on desktop and mobile

## 🛠️ Setup Instructions

### Prerequisites
- .NET 10 SDK
- Node.js 18+
- Angular CLI
- Docker (for SQL Server)

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd GymBackend
   ```

2. Update `appsettings.json` with your database and AI credentials:
   ```json
   {
     "ConnectionStrings": {
       "DefaultConnection": "Server=localhost,1434;Database=GYMDB;User ID=sa;Password=YourPassword;TrustServerCertificate=True;"
     },
     "Groq": {
       "ApiKey": "your-groq-api-key"
     }
   }
   ```

3. Run SQL Server in Docker:
   ```bash
   docker run -e 'ACCEPT_EULA=Y' -e 'MSSQL_SA_PASSWORD=YourPassword' -p 1434:1433 --name gym-sqlserver -d mcr.microsoft.com/mssql/server:2022-latest
   ```

4. Apply database migrations:
   ```bash
   dotnet ef database update
   ```

5. Run the backend:
   ```bash
   dotnet run
   ```

   API will be available at: http://localhost:5000
   Swagger UI: http://localhost:5000/swagger

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   ng serve
   ```

   App will be available at: http://localhost:4200

## 🔑 Getting API Keys

### Groq AI (Free)
1. Go to https://console.groq.com/keys
2. Sign up with Google/GitHub
3. Create a new API key
4. Add it to `GymBackend/appsettings.json`

## 📁 Project Structure

```
Gym/
├── GymBackend/                 # ASP.NET Core API
│   ├── Controllers/           # API endpoints
│   ├── Models/                # Entity models
│   ├── DTOs/                  # Data transfer objects
│   ├── Services/              # Business logic
│   ├── Data/                  # DbContext
│   └── Migrations/            # EF Core migrations
│
├── frontend/                   # Angular app
│   └── src/app/
│       ├── pages/             # Page components
│       ├── components/        # Reusable components
│       ├── services/          # API services
│       └── models/            # TypeScript interfaces
│
└── README.md
```

## 🔒 Security Notes

- **Never commit** `appsettings.json` with real credentials
- Use environment variables in production
- JWT tokens stored in localStorage (consider httpOnly cookies for production)
- API keys should be stored securely (Azure Key Vault, AWS Secrets Manager, etc.)

## 🚀 Deployment

### Backend
- Deploy to Azure App Service, AWS Elastic Beanstalk, or any .NET hosting
- Set environment variables for connection strings and API keys
- Enable HTTPS in production

### Frontend
- Build: `ng build --configuration production`
- Deploy to Netlify, Vercel, or any static hosting
- Update API URL in `api.service.ts` for production

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Built with ❤️ using Angular and ASP.NET Core**