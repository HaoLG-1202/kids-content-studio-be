# Kids Content Studio Backend

Backend API cho **Kids Content Studio**, xây dựng bằng **NestJS**, **Prisma** và **PostgreSQL (Neon)** theo hướng **Clean Architecture**.

## Cài đặt

```bash
pnpm install
```

Tạo file `.env` ở thư mục gốc với các biến môi trường:

```env
DATABASE_URL="postgresql://..."
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
PORT=4000
```

Tạo Prisma Client và chạy migration:

```bash
pnpm prisma generate
pnpm prisma migrate dev
```

## Chạy ứng dụng

```bash
# development (watch mode)
pnpm dev
# hoặc
pnpm run dev

# chạy 1 lần không watch
pnpm start

# debug mode
pnpm start:debug

# build & production
pnpm build
pnpm start:prod
```

Mặc định server chạy tại:

- API: `http://localhost:4000/api`
- Swagger Docs: `http://localhost:4000/api/docs`

## Kiểm thử & Lint

```bash
# unit tests
pnpm test

# watch mode
pnpm test:watch

# test coverage
pnpm test:cov

# e2e tests
pnpm test:e2e

# lint & format
pnpm lint
pnpm format
```

## Cấu trúc thư mục (Clean Architecture)

```text
src/
├── core/
│   ├── domain/errors/           # Base DomainError (Conflict, Unauthorized, NotFound)
│   ├── infrastructure/prisma/   # PrismaService, PrismaModule
│   └── presentation/filters/    # DomainExceptionFilter (map lỗi domain -> HTTP status)
└── modules/
    ├── auth/
    │   ├── domain/              # Lỗi nghiệp vụ auth
    │   ├── application/         # Ports (PasswordHasher, TokenService) & Use Cases (Register, Login)
    │   ├── infrastructure/      # BcryptPasswordHasher, JwtTokenService, JwtStrategy
    │   ├── presentation/        # AuthController, DTOs, Guards, Decorators
    │   └── auth.module.ts
    └── users/
        ├── domain/              # User entity & UserRepository interface
        ├── application/         # GetUsersUseCase
        ├── infrastructure/      # PrismaUserRepository
        ├── presentation/        # UsersController, DTOs
        └── users.module.ts
```

### Quy tắc phụ thuộc

- `domain/` không phụ thuộc vào NestJS, Prisma hay thư viện bên ngoài.
- `application/` chỉ phụ thuộc vào `domain/` và các interface (ports).
- `infrastructure/` cài đặt các interface của `domain/` và `application/`.
- `presentation/` xử lý HTTP (controller, DTO, guard) và gọi use case.

## Ghi chú Swagger Decorators

| Decorator | Chức năng |
| --- | --- |
| `@ApiTags()` | Nhóm API |
| `@ApiOperation()` | Mô tả API |
| `@ApiResponse()` | Mô tả response |
| `@ApiBearerAuth()` | Khai báo JWT Bearer |
| `@ApiProperty()` | Mô tả DTO property |
| `@ApiPropertyOptional()` | Property không bắt buộc |
| `@ApiQuery()` | Mô tả query parameter |
| `@ApiParam()` | Mô tả path parameter |
| `@ApiBody()` | Mô tả request body |
