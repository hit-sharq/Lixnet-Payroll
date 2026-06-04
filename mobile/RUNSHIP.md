# Mobile App — Runsheet

## Current State
- TypeScript: **0 errors** (`npx tsc --noEmit` passes cleanly)
- Source: 10 files (9 screens + 1 api client)
- Architecture: Expo Router, React Native, no native modules
- Auth: uses Clerk JS SDK on mobile as well (`@clerk/clerk-js`)
- API: all tabs hit `EXPO_PUBLIC_API_URL` + `/api/*` — no local mocking

## Dependencies
- ✅ All deps installed (node_modules exists)
- ✅ TypeScript config: `expo/tsconfig.base` + path alias `@/*` → `./*`
- ⚠️ `scripts.start` references `$REPLIT_DEV_DOMAIN` — won't work outside Replit
- ✅ `scripts.web` → `expo start --web --port 8080`

## Issues Fixed This Session

### apiFetch (constants/api.ts)
**Before:** `return res.json()` — throws SyntaxError on non-JSON error bodies, breaks `try/catch` in callers.
**After:** Checks `res.ok`, throws a typed `Error` on non-2xx so caller error handlers actually catch it. Guards non-JSON parse with fallback.

### attendance/today field name mismatch (`lib/attendance/attendance-service.ts`)
**Before:** `getTodayStatus()` returned `{ hasClockedIn, hasClockedOut, ... }`
**After:** Returns `{ clockedIn, clockInTime, clockOutTime, ... }` matching `TodayStatus` interface in `attendance.tsx`. Without this fix, `todayStatus?.clockedIn` was always `undefined` — button state was wrong at runtime.

### employees.tsx StyleSheet (`fontFamily: "monospace" ?? undefined`)
`?? undefined` on a non-nullish literal is unreachable — removed the `?? undefined`.

## Real Runtime Issues (not yet tested, correctness of API responses)

| Screen | Endpoint | Issue |
|---|---|---|
| `attendance.tsx` | `GET /api/attendance/history` | Returns `{ success, data: { records, pagination, summary } }`. Mobile reads `historyRes.data` as the array — needs `.records` |
| `employees.tsx` | `GET /api/employees` | Expects `json.data.employees` + `json.data.pagination` — **works** ✓ |
| `payroll.tsx` | `GET /api/payroll/runs` + `entries` | Works ✓ |
| `leave.tsx` | `GET /api/leave/requests` | Returns `{ success, data: { requests, pagination } }` — mobile does `json.data.requests` ✓ |
| `wallet.tsx` | `GET /api/wallet/balance` | Returns `{ balance, success }` — mobile checks `balanceRes.success` then `balanceRes.data` — should be `balanceRes.balance` or fix apiFetch to unwrap |
| `profile.tsx` | `GET /api/profile` + `/api/dashboard` | `dashboardRes.data.kpi.*` — works ✓ |

### attendance/history fix needed
```ts
// mobile/app/(tabs)/attendance.tsx line 55
// BEFORE:  if (historyRes.success) setHistory(historyRes.data || []);
// AFTER:   if (historyRes.success) setHistory(historyRes.data.records || []);
```

### wallet/balance fix needed
```ts
// mobile/app/(tabs)/wallet.tsx line 64
// BEFORE:  if (balanceRes.success) setBalance(balanceRes.data);
// AFTER:   if (balanceRes.success) setBalance(balanceRes.balance);
```

## How to Run Mobile

```bash
cd mobile
# 1. Set API URL
echo 'EXPO_PUBLIC_API_URL=http://localhost:3000' > .env
# 2. Install (skip if already done)
npm install
# 3. Type-check
npx tsc --noEmit
# 4. Start dev server
npm run web
```
Then open http://localhost:8080. Log in with Clerk (dev keys).

## Checklist for "Mobile App Ready"

- [x] TypeScript compiles with 0 errors
- [ ] `apiFetch` handles non-2xx gracefully ✓ (fixed)
- [ ] `attendance/today` field names match mobile interface ✓ (fixed)
- [ ] `attendance/history` returns right shape (needs `data.records` fix)
- [ ] `wallet/balance` returns right shape (needs `data.balance` fix)
- [ ] Mobile actually boots in Expo web / simulator
- [ ] All 7 tabs load without 404/500
- [ ] Clerk sign-in → mobile lands on dashboard (not stuck on loading)
