# Blog App - Full Stack Project

Một ứng dụng blog đầy đủ với React Frontend, NestJS Backend, và PostgreSQL Database.

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + React Router
- **Backend**: NestJS + TypeORM + JWT Auth
- **Database**: PostgreSQL
- **Containerization**: Docker & Docker Compose

## Project Structure

```
blog-app/
├── backend/          # NestJS API
│   ├── src/
│   │   ├── auth/     # JWT authentication
│   │   ├── posts/    # Blog posts module
│   │   ├── users/    # User management
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
├── frontend/         # React SPA
│   ├── src/
│   │   ├── pages/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml
```

## Quick Start

### With Docker Compose (Recommended)

```bash
docker-compose up --build
```

Ứng dụng sẽ chạy tại:
- Frontend: http://localhost
- Backend API: http://localhost:3000
- PostgreSQL: localhost:5432

Nếu muốn đổi port khi chạy local, tạo file `.env` ở thư mục gốc:

```env
FRONTEND_PORT=3001
BACKEND_PORT=3000
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=blog_db
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRATION=24h
NODE_ENV=development
```

### Manual Setup

#### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
```

Backend sẽ chạy tại http://localhost:3000

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend sẽ chạy tại http://localhost:3001

#### Database

```bash
# Cài PostgreSQL hoặc dùng Docker
docker run -d -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:16-alpine
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Đăng ký user mới
- `POST /api/auth/login` - Đăng nhập

### Posts
- `GET /posts` - Lấy tất cả published posts
- `GET /posts/:id` - Lấy post chi tiết
- `POST /posts` - Tạo post (require auth)
- `PUT /posts/:id` - Cập nhật post (require auth)
- `DELETE /posts/:id` - Xóa post (require auth)
- `GET /posts/author/:authorId` - Lấy posts của author

### Users
- `GET /users/:id` - Lấy thông tin user
- `GET /users/profile/me` - Lấy profile user hiện tại (require auth)

## Development

### Backend

```bash
cd backend
npm run start:dev      # Watch mode
npm run build          # Build
npm run test          # Run tests
```

### Frontend

```bash
cd frontend
npm run dev           # Dev server
npm run build         # Build
npm run lint          # Lint code
```

## Environment Variables

### Backend (.env)

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/blog_db
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRATION=24h
PORT=3000
NODE_ENV=development
```

## Domain With Nginx

File [frontend/nginx.conf](d:/projects/study/blog-app/frontend/nginx.conf) hiện tại đã đủ để chạy một domain HTTP:

- `http://your-domain.com/` cho frontend
- `http://your-domain.com/api/...` cho backend

Chỉ cần:

1. Trỏ DNS `A record` của domain về IP server.
2. Chạy Docker Compose với `FRONTEND_PORT=80`.
3. Truy cập domain là Nginx sẽ serve frontend và proxy `/api` vào backend.

Ví dụ file `.env` trên server:

```env
FRONTEND_PORT=80
BACKEND_PORT=3000
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=change-me
POSTGRES_DB=blog_db
JWT_SECRET=change-this-in-production
JWT_EXPIRATION=24h
NODE_ENV=production
```

Chạy ứng dụng:

```bash
docker compose up --build -d
```

Lưu ý: cấu hình hiện tại vẫn public `backend` và `postgres`. Nếu bạn muốn khóa hai cổng này lại cho production, mình có thể chỉnh tiếp ngay trong cùng file `docker-compose.yml`.

## Features

- ✅ User authentication with JWT
- ✅ Create, read, update, delete blog posts
- ✅ Author information
- ✅ Published/draft posts
- ✅ Responsive UI
- ✅ Full TypeScript support
- ✅ Database persistence

## Next Steps

1. Deploy lên EC2 với CI/CD
2. Thêm comments trên posts
3. Thêm categories/tags
4. Thêm search functionality
5. Thêm image upload
