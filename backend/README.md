# Broker Integration Backend (.NET 8)

## Features
- Clean Architecture, modular broker services
- RESTful API for Dhan, Angel One, Zerodha
- Background jobs, logging, health checks, Swagger docs

## Setup
- Update appsettings.json with your DB and broker credentials
- Run EF Core migrations: dotnet ef database update
- Start API: dotnet run --project src/Api
- Access Swagger UI: http://localhost:5000/swagger

## Extending
- Add new broker service in Infrastructure/Brokers
- Register service in DI in Program.cs

## API Endpoints (Sample)
- POST /api/v1/dhan/authenticate
- POST /api/v1/dhan/orders
- GET /api/v1/dhan/trades
- GET /health
