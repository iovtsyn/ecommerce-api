# E-commerce API Endpoints

## Auth

POST /api/auth/register
POST /api/auth/login
GET /api/auth/me

## Products

GET /api/products
GET /api/products/:id
POST /api/products
PUT /api/products/:id
DELETE /api/products/:id

## Users

GET /api/users/:id
PUT /api/users/:id
DELETE /api/users/:id

## Cart

GET /api/cart
POST /api/cart/items
PUT /api/cart/items/:itemId
DELETE /api/cart/items/:itemId
DELETE /api/cart

## Checkout

POST /api/cart/checkout

## Orders

GET /api/orders
GET /api/orders/:id
PUT /api/orders/:id
DELETE /api/orders/:id
