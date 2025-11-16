# Quick Setup Guide - Decentralized Voting System

## Prerequisites
- Node.js (v18.14.0)
- Python (v3.9)
- MySQL Server
- Ganache
- MetaMask Browser Extension
- Truffle

## Quick Start Commands

### 1. Database Setup
```powershell
# Create database
mysql -u root -p

# In MySQL prompt:
CREATE DATABASE sajal_db;
USE sajal_db;

# Create voters table
CREATE TABLE voters (
    voter_id VARCHAR(42) PRIMARY KEY,
    password VARCHAR(255),
    role VARCHAR(20)
);

# Add admin account (replace with your Ganache address)
INSERT INTO voters (voter_id, password, role) 
VALUES ('0xYourGanacheAddress', 'admin123', 'admin');

# Exit MySQL
EXIT;
```

### 2. Configure Environment
Update `Database_API/.env`:
```
MYSQL_USER="root"
MYSQL_PASSWORD="your_password"
MYSQL_HOST="localhost"
MYSQL_DB="sajal_db"
SECRET_KEY="d2b861a623b1d0e89f7c91c313bce1db34fbce8356ca80cf38b72e4c5a832ed5f0fa7136ef0ed5c32641308daa88c29c108d85835afcf37e5385c8e2c4cacee6"
```

### 3. Install Dependencies
```powershell
# Install Node.js dependencies
npm install

# Install Truffle globally
npm install -g truffle

# Install Python dependencies
pip install fastapi mysql-connector-python pydantic python-dotenv uvicorn PyJWT
```

### 4. Start Ganache
- Open Ganache GUI
- Create/Open workspace named "development"
- Verify settings:
  - Port: 7545
  - Network ID: 1337
- Add `truffle-config.js` to the workspace

### 5. Configure MetaMask
1. Add Custom Network:
   - Network Name: `Localhost 7545`
   - RPC URL: `http://127.0.0.1:7545`
   - Chain ID: `1337`
   - Currency Symbol: `ETH`

2. Import Account:
   - Copy private key from Ganache (first account)
   - Import into MetaMask
   - **IMPORTANT:** Switch MetaMask to "Localhost 7545" network

### 6. Deploy Smart Contracts
```powershell
# Clean old builds
Remove-Item -Recurse -Force build\contracts

# Deploy contracts
truffle migrate --reset
```

### 7. Build Frontend
```powershell
# Bundle JavaScript
browserify ./src/js/app.js -o ./src/dist/app.bundle.js
```

### 8. Start Application

**Terminal 1 - Node Server:**
```powershell
node index.js
```

**Terminal 2 - Database API:**
```powershell
cd Database_API
uvicorn main:app --reload --host 127.0.0.1
```

### 9. Access Application
Open browser: http://localhost:8080/

## Verification Checklist
- [ ] Ganache is running on port 7545
- [ ] MetaMask is on "Localhost 7545" network (Chain ID: 0x539)
- [ ] Admin account imported in MetaMask
- [ ] Database has voters table with admin entry
- [ ] Node server running on port 8080
- [ ] Database API running on port 8000
- [ ] Contracts deployed successfully

## Common Issues

### "network/artifact mismatch"
**Solution:** MetaMask is on wrong network
```javascript
// Check in browser console:
ethereum.chainId  // Should return '0x539' (1337 in hex)
```
Switch MetaMask to "Localhost 7545"

### "from field must be defined"
**Solution:** Refresh page after switching MetaMask network

### MetaMask not connecting
**Solution:** 
1. Check MetaMask is unlocked
2. Verify correct network selected
3. Refresh page (Ctrl + Shift + R)

### Database connection error
**Solution:** Verify credentials in `Database_API/.env`

## Quick Commands Reference

```powershell
# View database data
mysql -u root -p[password] sajal_db -e "SELECT * FROM voters;"

# Rebuild contracts
Remove-Item -Recurse -Force build\contracts
truffle migrate --reset
browserify ./src/js/app.js -o ./src/dist/app.bundle.js

# Check MetaMask network (in browser console)
ethereum.chainId

# Restart servers
# Stop with Ctrl+C, then restart:
node index.js
cd Database_API && uvicorn main:app --reload --host 127.0.0.1
```

## Project Structure
```
├── contracts/           # Solidity smart contracts
├── migrations/          # Deployment scripts
├── src/
│   ├── html/           # Frontend pages
│   ├── js/             # JavaScript logic
│   ├── css/            # Stylesheets
│   └── dist/           # Bundled files
├── Database_API/       # FastAPI backend
├── build/              # Compiled contracts
└── truffle-config.js   # Truffle configuration
```

## Support
For detailed information, check the main [README.md](README.md) or watch the [YouTube tutorial](https://www.youtube.com/watch?v=a5CJ70D2P-E).
