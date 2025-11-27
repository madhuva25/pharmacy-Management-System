# Pharmacy Management System (PHRMS)

A full-stack microservices-based Pharmacy Management System built with Spring Boot and React.

## 🏗️ Architecture

### Backend (Microservices)
- **Inventory Service** (Port 8883) - Manages medicine stock
- **Daily Sales Service** (Port 8884) - Handles sales transactions
- **Dashboard Service** (Port 8882) - Provides analytics

### Frontend
- **React + Vite** - Modern web interface
- **Port 5173** - Development server

## 🛠️ Technologies

### Backend
- Java 17
- Spring Boot 3.x
- MySQL Database
- Apache Kafka
- Maven
- Lombok

### Frontend
- React 18
- Vite
- Axios
- Lucide Icons

## 📋 Features

### Dashboard
- Real-time inventory statistics
- Today's sales count
- Lifetime revenue tracking
- Recent sales overview

### Inventory Management
- Add/Edit/Delete inventory items
- Track stock levels
- Batch and expiry date management
- Low stock alerts

### Daily Sales
- Create new sales transactions
- Shopping cart functionality
- Automatic inventory updates
- Sales history tracking

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 16+
- MySQL 8+
- Maven 3+

### Backend Setup

1. **Configure Database**
   - Create MySQL database named `pros`
   - Update credentials in `application.properties` files

2. **Start Services**
   ```bash
   # Inventory Service
   cd BE/pros/inventory
   mvn spring-boot:run

   # Daily Sales Service
   cd BE/pros/dailySales
   mvn spring-boot:run

   # Dashboard Service
   cd BE/pros/dashbord
   mvn spring-boot:run
   ```

### Frontend Setup

```bash
cd phrms
npm install
npm run dev
```

Access the application at `http://localhost:5173`

## 📁 Project Structure

```
SPBRPhm/
├── BE/pros/              # Backend microservices
│   ├── inventory/        # Inventory service
│   ├── dailySales/       # Sales service
│   └── dashbord/         # Dashboard service
└── phrms/                # React frontend
    ├── src/
    │   ├── comp/         # Components
    │   └── Servises/     # API services
    └── package.json
```

## 🔧 Configuration

### Database
- **Host**: localhost:3306
- **Database**: pros
- **Update credentials** in each service's `application.properties`

### Ports
- Inventory: 8883
- Daily Sales: 8884
- Dashboard: 8882
- Frontend: 5173

## 💾 Database Schema

### Inventory
- Product details (name, stock, price)
- Batch and expiry tracking

### Sales
- Hierarchical structure (Sale → Items)
- Date and total tracking

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.
