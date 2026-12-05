# Backend plan

## Stack
Next.js + Tailwind (frontend), Node.js + Express + Prisma, PostgreSQL, Redis (OTP, rate limits), SMS/WhatsApp provider.

## Booking flow
1. Patient picks a date -> `GET /api/slots?date=` (no Sundays, no past dates, only free slots)
2. Patient picks slot, enters name, phone, reason
3. Phone OTP: `POST /api/otp/send`, `POST /api/otp/verify`
4. `POST /api/appointments`: validate -> transaction -> re-check slot -> save
5. Confirmation to patient (WhatsApp/SMS) and alert to clinic
6. Reminder jobs 24h and 2h before visit
7. Reschedule/cancel via `PATCH`/`DELETE /api/appointments/:code`
8. Clinic marks COMPLETED / NO_SHOW in admin panel

Status: PENDING -> CONFIRMED -> COMPLETED (or CANCELLED / NO_SHOW)

## Slots
Mon-Sat, 7:00 PM-9:30 PM, slot length configurable. UNIQUE(date, start_time) prevents double booking. `blocked_dates` for holidays.

## Tables
patients, appointments, blocked_dates, settings, admins, otps, blog_posts, messages

## API
Public: /api/slots, /api/otp/*, /api/appointments (POST/GET/PATCH/DELETE), /api/blogs, /api/contact
Admin: /api/admin/login, /api/admin/appointments, /api/admin/blocked-dates, /api/admin/blogs

## Security
HTTPS, bcrypt/argon2, short-lived JWT, rate limits + captcha, server-side validation,
consent + privacy policy (India DPDP Act 2023), no sensitive data in logs.

## Build order
Week 1 slots + booking API | Week 2 OTP + notifications + reminders | Week 3 admin panel | Week 4 blog CMS, tests, deploy
