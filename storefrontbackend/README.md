# Storefront Backend Project

## Environment Variables
The following environment variables should be configured in a `.env` file at the root of the project:

- `POSTGRES_HOST`: The host for the PostgreSQL database (e.g., 127.0.0.1)
- `POSTGRES_DB`: The name of the development database (e.g., full_stack_dev)
- `POSTGRES_TEST_DB`: The name of the test database (e.g., full_stack_test)
- `POSTGRES_USER`: The PostgreSQL user (e.g., full_stack_user)
- `POSTGRES_PASSWORD`: The password for the PostgreSQL user
- `ENV`: The environment (e.g., dev or test)
- `TOKEN_SECRET`: Secret string used for JWT signing
- `SALT_ROUNDS`: The number of salt rounds for bcrypt (e.g., 10)
- `PEPPER`: Pepper string used alongside bcrypt

## Database Setup
1. Ensure PostgreSQL is installed and running on port `5432` (default).
2. Run the automated database setup script (this creates the databases, user, and grants privileges):
   ```bash
   npm run db:setup
   ```
3. Run migrations:
   - `npm run migrate:up` (or `npx db-migrate up`)

## Ports
- Backend Server: Running on port `3000`
- PostgreSQL Database: Running on port `5432`

## Package Installation
To install the dependencies required for this project, run:
```bash
npm install
```

To run tests:
```bash
npm run test
```

To start the server:
```bash
npm run start
```
