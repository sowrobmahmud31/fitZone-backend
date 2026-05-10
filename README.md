# FitZone Backend

## চালানোর নিয়ম

```bash
# ১. Dependencies install করো
npm install

# ২. .env file এ MongoDB URL দাও
MONGO_URI=mongodb+srv://...

# ৩. Server চালাও
npm run dev
```

## API List

### Auth
| Method | URL | কাজ |
|--------|-----|-----|
| POST | /api/auth/register | নতুন account |
| POST | /api/auth/login | login |

### Products
| Method | URL | কাজ | কে পারবে |
|--------|-----|-----|---------|
| GET | /api/products | সব product | সবাই |
| GET | /api/products/:id | একটা product | সবাই |
| POST | /api/products | যোগ করো | Admin |
| PUT | /api/products/:id | আপডেট | Admin |
| DELETE | /api/products/:id | মুছো | Admin |

### Orders
| Method | URL | কাজ | কে পারবে |
|--------|-----|-----|---------|
| POST | /api/orders | order দাও | User |
| GET | /api/orders/user | আমার orders | User |
| GET | /api/orders | সব orders | Admin |
| PUT | /api/orders/:id | status update | Admin |

### Users
| Method | URL | কাজ | কে পারবে |
|--------|-----|-----|---------|
| GET | /api/users | সব users | Admin |
| PUT | /api/users/wishlist | wishlist | User |
