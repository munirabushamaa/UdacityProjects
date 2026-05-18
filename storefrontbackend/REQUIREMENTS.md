# API Requirements

## RESTful Routes

### Users
- `GET /users` - Index (Token required)
- `GET /users/:id` - Show (Token required)
- `POST /users` - Create
- `DELETE /users/:id` - Delete (Token required)
- `POST /users/authenticate` - Authenticate user and get token

### Products
- `GET /products` - Index
- `GET /products/:id` - Show
- `POST /products` - Create (Token required)
- `DELETE /products/:id` - Delete (Token required)

### Orders
- `GET /orders` - Index (Token required)
- `GET /orders/:id` - Show (Token required)
- `POST /orders` - Create (Token required)
- `DELETE /orders/:id` - Delete (Token required)
- `POST /orders/:id/products` - Add Product to Order (Token required)

### Dashboard (Optional/Extra)
- `GET /products-in-orders` - Shows products in orders

## Database Schema

### Table: users
- `id`: SERIAL PRIMARY KEY
- `username`: VARCHAR(100) NOT NULL
- `firstname`: VARCHAR(100)
- `lastname`: VARCHAR(100)
- `password_digest`: VARCHAR NOT NULL

### Table: products
- `id`: SERIAL PRIMARY KEY
- `name`: VARCHAR(100) NOT NULL
- `price`: INTEGER NOT NULL

### Table: orders
- `id`: SERIAL PRIMARY KEY
- `status`: VARCHAR(15) DEFAULT 'active'
- `user_id`: BIGINT REFERENCES users(id) NOT NULL

### Table: order_products
- `id`: SERIAL PRIMARY KEY
- `quantity`: INTEGER NOT NULL
- `order_id`: BIGINT REFERENCES orders(id) NOT NULL
- `product_id`: BIGINT REFERENCES products(id) NOT NULL
