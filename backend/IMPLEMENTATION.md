# Lumina Skin - Distributed E-Commerce Platform

## 🚀 Features Implemented

### 1. **Enhanced Authentication System**
- ✅ JWT with Access & Refresh Tokens
- ✅ Role-Based Access Control (RBAC)
- ✅ Multi-role support: User, Admin, Vendor
- ✅ Secure session management
- ✅ Token refresh mechanism

### 2. **Product & Inventory Management**
- ✅ CRUD operations for products
- ✅ Cloudinary image management
- ✅ Redis caching layer (optional)
- ✅ Real-time inventory sync
- ✅ Low stock alerts

### 3. **Real-Time Shopping Cart**
- ✅ WebSocket integration
- ✅ Live cart updates across devices
- ✅ Intelligent price recalculation
- ✅ Session persistence

### 4. **Event-Driven Order Processing**
- ✅ Event-based workflow
- ✅ Order lifecycle tracking
- ✅ Transaction safety
- ✅ Automated notifications
- ✅ Inventory synchronization

### 5. **Admin Analytics Dashboard**
- ✅ Real-time metrics
- ✅ Sales trends & charts
- ✅ Revenue analytics
- ✅ Top products tracking
- ✅ User activity monitoring

## 📋 Prerequisites

- Node.js v16+
- MongoDB v5+
- Redis (Optional - for caching)
- Cloudinary Account

## 🛠️ Installation

### 1. Install Dependencies

```bash
cd backend
npm install
```

New packages added:
- `socket.io` - WebSocket support
- `redis` - Caching layer

### 2. Environment Configuration

Update your `.env` file:

```env
# JWT Secrets
JWT_SECRET=your_jwt_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

# Redis (Optional)
REDIS_ENABLED=false
REDIS_URL=redis://localhost:6379

# WebSocket
SOCKET_ENABLED=true
```

### 3. Start Services

```bash
# Start MongoDB (if not running)
mongod

# Start Redis (optional)
redis-server

# Start Backend
cd backend
npm run server
```

## 🔐 Authentication Flow

### Access Token (15 minutes)
- Short-lived for security
- Used for API requests

### Refresh Token (7 days)
- Stored in database
- Used to generate new access tokens

### API Endpoints

```javascript
// Login
POST /api/user/login
Response: { accessToken, refreshToken, user }

// Refresh Token
POST /api/auth/refresh
Body: { refreshToken }
Response: { accessToken, refreshToken }

// Logout
POST /api/auth/logout
Body: { userId }
```

## 🎯 Role-Based Access Control

### Roles
- `user` - Regular customers
- `admin` - Full access
- `vendor` - Product management

### Usage Example

```javascript
// Protect route with role
import checkRole from './middleware/roleAuth.js';

router.get('/admin-only', checkRole('admin'), controller);
router.get('/admin-vendor', checkRole('admin', 'vendor'), controller);
```

## 📊 Analytics API

### Dashboard Analytics
```javascript
GET /api/analytics/dashboard?period=7d
```

Returns:
- Total orders
- Total revenue
- Total users
- Top products
- Sales trends

### Real-Time Metrics
```javascript
GET /api/analytics/realtime
```

Returns:
- Active users
- Orders today
- Revenue today
- Low stock alerts

## 🔌 WebSocket Events

### Client Connection

```javascript
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

// Join user room
socket.emit('join-user-room', userId);

// Listen for cart updates
socket.on('cart-updated', (cartData) => {
    console.log('Cart updated:', cartData);
});

// Listen for order updates
socket.on('order-updated', (orderData) => {
    console.log('Order status:', orderData);
});

// Listen for analytics
socket.on('analytics-update', (data) => {
    console.log('Analytics:', data);
});
```

## 🎪 Event-Driven Order Processing

### Available Events

```javascript
import { emitOrderEvent } from './events/orderEvents.js';

// Emit events
emitOrderEvent('order:created', orderData);
emitOrderEvent('order:paid', orderData);
emitOrderEvent('order:shipped', orderData);
emitOrderEvent('order:delivered', orderData);
emitOrderEvent('order:cancelled', orderData);
```

### Order Lifecycle
1. `order:created` → Confirmation email, inventory update
2. `order:paid` → Payment processing, invoice generation
3. `order:shipped` → Shipping notification, tracking update
4. `order:delivered` → Delivery confirmation, review request
5. `order:cancelled` → Refund, inventory restore

## 💾 Redis Caching

### Enable Redis

```env
REDIS_ENABLED=true
REDIS_URL=redis://localhost:6379
```

### Usage

```javascript
import { getCache, setCache, deleteCache } from './config/redis.js';

// Get cached data
const cachedProducts = await getCache('products:all');

// Set cache (1 hour expiration)
await setCache('products:all', productsData, 3600);

// Delete cache
await deleteCache('products:all');
```

## 📈 Performance Features

1. **Redis Caching**
   - Product data caching
   - Reduces database load
   - Fast response times

2. **WebSocket**
   - Real-time updates
   - Reduced HTTP polling
   - Better user experience

3. **Event-Driven**
   - Asynchronous processing
   - Better scalability
   - Decoupled architecture

4. **Database Indexing**
   - Optimized queries
   - Fast analytics
   - Efficient lookups

## 🔒 Security Features

- JWT with refresh tokens
- Role-based authorization
- CORS protection
- Password hashing (bcrypt)
- Input validation
- SQL injection prevention

## 📱 API Testing

### Test Authentication
```bash
# Login
curl -X POST http://localhost:5000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@ecommerce.com","password":"admin123"}'

# Refresh Token
curl -X POST http://localhost:5000/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"your_refresh_token"}'
```

### Test Analytics (Admin Only)
```bash
curl -X GET http://localhost:5000/api/analytics/dashboard?period=7d \
  -H "token: your_access_token"
```

## 📝 Project Structure

```
backend/
├── config/
│   ├── mongodb.js        # Database connection
│   ├── cloudinary.js     # Image storage
│   ├── redis.js          # Caching layer
│   └── socket.js         # WebSocket config
├── controllers/
│   ├── analyticsController.js  # Analytics logic
│   └── ...
├── events/
│   └── orderEvents.js    # Event handlers
├── middleware/
│   ├── roleAuth.js       # RBAC middleware
│   └── refreshTokenAuth.js
├── models/
│   ├── analyticsModel.js
│   └── ...
├── routes/
│   ├── analyticsRoute.js
│   ├── authRoute.js
│   └── ...
├── utils/
│   └── tokenGenerator.js
└── server.js             # Main entry point
```

## 🎨 Admin Dashboard Features

1. **Real-Time Metrics**
   - Live order count
   - Current revenue
   - Active users
   - System status

2. **Analytics Charts**
   - Sales trends
   - Revenue graphs
   - Top products
   - User growth

3. **Inventory Management**
   - Low stock alerts
   - Product performance
   - Stock levels

## 🚀 Deployment

### Production Checklist
- [ ] Set strong JWT secrets
- [ ] Enable Redis for caching
- [ ] Configure CORS properly
- [ ] Set up SSL/HTTPS
- [ ] Configure environment variables
- [ ] Enable production logging
- [ ] Set up monitoring

## 📚 Additional Resources

- [JWT Best Practices](https://jwt.io/introduction)
- [Socket.io Documentation](https://socket.io/docs/)
- [Redis Documentation](https://redis.io/documentation)
- [Node.js Event Emitters](https://nodejs.org/api/events.html)

## 🤝 Contributing

This is a distributed e-commerce platform with enterprise-level features including real-time updates, caching, event-driven architecture, and comprehensive analytics.

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Lumina Skin** - Premium Skincare E-Commerce Platform 🧴✨
