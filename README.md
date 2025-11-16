# Decentralized Voting System

This is my own version of a decentralized voting system built on Ethereum blockchain.

Author: 123sajal
Date: 2025-11-14

## How to Run This Project

### Prerequisites
- Node.js (v18.14.0)
- Python (v3.9)
- MySQL Server
- Ganache
- MetaMask Browser Extension
- Truffle

### Step 1: Database Setup
Create the MySQL database and voters table:
```sql
CREATE DATABASE sajal_db;
USE sajal_db;

CREATE TABLE voters (
    voter_id VARCHAR(42) PRIMARY KEY,
    password VARCHAR(255),
    role VARCHAR(20)
);

-- Add admin account (replace with your Ganache address)
INSERT INTO voters (voter_id, password, role) 
VALUES ('0xYourGanacheAddress', 'admin123', 'admin');
```

### Step 2: Configure Environment
Update `Database_API/.env` with your MySQL credentials:
```
MYSQL_USER="root"
MYSQL_PASSWORD="your_password"
MYSQL_HOST="localhost"
MYSQL_DB="sajal_db"
SECRET_KEY="d2b861a623b1d0e89f7c91c313bce1db34fbce8356ca80cf38b72e4c5a832ed5f0fa7136ef0ed5c32641308daa88c29c108d85835afcf37e5385c8e2c4cacee6"
```

### Step 3: Install Dependencies
```bash
# Install Node.js dependencies
npm install

# Install Truffle globally
npm install -g truffle

# Install Python dependencies
pip install fastapi mysql-connector-python pydantic python-dotenv uvicorn PyJWT
```

### Step 4: Start Ganache
1. Open Ganache GUI
2. Create/Open workspace named "development"
3. Verify settings: Port 7545, Network ID 1337
4. Add `truffle-config.js` to the workspace

### Step 5: Configure MetaMask
1. Add Custom Network:
   - Network Name: `Localhost 7545`
   - RPC URL: `http://127.0.0.1:7545`
   - Chain ID: `1337`
   - Currency Symbol: `ETH`

2. Import Account from Ganache (copy private key from first account)
3. **Switch MetaMask to "Localhost 7545" network**

### Step 6: Deploy Smart Contracts
```bash
truffle migrate --reset
```

### Step 7: Build Frontend
```bash
browserify ./src/js/app.js -o ./src/dist/app.bundle.js
```

### Step 8: Start Application
Open two terminals:

**Terminal 1 - Node Server:**
```bash
node index.js
```

**Terminal 2 - Database API:**
```bash
cd Database_API
uvicorn main:app --reload --host 127.0.0.1
```

### Step 9: Access Application
Open your browser and navigate to: **http://localhost:8080/**

## Troubleshooting
- **"network/artifact mismatch"**: Make sure MetaMask is on "Localhost 7545" network
- **"from field must be defined"**: Refresh the page after switching MetaMask network
- **MetaMask not connecting**: Check MetaMask is unlocked and on correct network

For detailed setup instructions, see [SETUP_GUIDE.md](SETUP_GUIDE.md)
