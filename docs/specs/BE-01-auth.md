# SPEC: BE-01 — Auth (Đăng ký / Đăng nhập)
> Phase 1 · Sprint 1 · Backend

## Mô tả
API xác thực cơ bản: đăng ký tài khoản mới và đăng nhập, trả về JWT access token.

## Database Schema

```sql
-- users
CREATE TABLE users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email       VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name        VARCHAR(255) NOT NULL,
  role        VARCHAR(50) DEFAULT NULL,  -- null = chưa onboard
  onboarded_at TIMESTAMP DEFAULT NULL,
  created_at  TIMESTAMP DEFAULT NOW()
);
```

## API Endpoints

### POST /api/auth/register
**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "Nguyễn Văn A"
}
```
**Response 201:**
```json
{
  "token": "eyJhbGc...",
  "user": { "id": "...", "email": "...", "name": "...", "role": null }
}
```
**Errors:**
- `409` — Email đã tồn tại: `{ "error": "EMAIL_EXISTS" }`
- `400` — Missing fields: `{ "error": "VALIDATION_ERROR", "fields": [...] }`

### POST /api/auth/login
**Request:**
```json
{ "email": "user@example.com", "password": "password123" }
```
**Response 200:**
```json
{
  "token": "eyJhbGc...",
  "user": { "id": "...", "email": "...", "name": "...", "role": "sales" }
}
```
**Errors:**
- `401` — Sai thông tin: `{ "error": "INVALID_CREDENTIALS" }`

### POST /api/auth/logout
**Response 200:** `{ "ok": true }`

## Task Checklist

### Setup
- [ ] Cài `bcrypt` (hash password)
- [ ] Cài `jsonwebtoken` hoặc `jose`
- [ ] Tạo `JWT_SECRET` trong `.env`
- [ ] Tạo bảng `users` trong DB

### Code
- [ ] `POST /api/auth/register` — validate, hash password, lưu DB, trả token
- [ ] `POST /api/auth/login` — tìm user, compare hash, trả token
- [ ] `POST /api/auth/logout` — invalidate token (blacklist hoặc client-side clear)
- [ ] Middleware `requireAuth(req)` — verify token, gắn `req.user`

### Test thủ công
- [ ] Đăng ký email mới → 201 + token
- [ ] Đăng ký email đã có → 409
- [ ] Login đúng → 200 + token
- [ ] Login sai password → 401
- [ ] Gọi protected route có token → pass
- [ ] Gọi protected route không có token → 401

### Security
- [ ] Password không bao giờ lưu plain text
- [ ] Token expire (ví dụ: 7 ngày)
- [ ] Rate-limit login endpoint (chống brute force) — optional Phase 1

## Dependencies
- Không có dependency vào task khác
- Blocked by: không có

## Owner
- BE dev (assign khi planning sprint)

## Definition of Done
- [ ] Endpoint đã deploy lên môi trường dev/staging
- [ ] Postman collection hoặc curl examples đã test pass
- [ ] Không có plain text password trong DB
