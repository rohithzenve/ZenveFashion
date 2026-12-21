# Zenve Fashion frontend ↔ backend integration

This integration targets the Spring Boot project in `backend_zenvefashion` and keeps the existing React/Vite UI.

## Run

1. Start the Spring Boot backend.
2. Confirm the backend is reachable at `http://localhost:8080`.
3. In this frontend, set `.env.local`:

   ```env
   VITE_API_BASE_URL=http://localhost:8080/api
   VITE_USE_MOCK=false
   ```

4. Run `npm install` and `npm run dev`.

## Central endpoint configuration

Change the base URL only in `.env.local`. Endpoint paths are centralized in `src/config/api.js`.

## Implemented API clients

- `authApi.js`: register, request OTP, verify OTP, refresh and logout.
- `userApi.js`: profile read/update/deactivate.
- `addressApi.js`: address CRUD and default address.
- `productApi.js`: products, product details, variants, filters, search, categories and homepage collections.
- `cartApi.js`: cart read/update/remove/add and summary.
- `couponApi.js`: validate/apply coupon.
- `checkoutApi.js`: checkout preview and order placement.
- `paymentApi.js`: Razorpay order creation, browser checkout and signature verification.
- `orderApi.js`: customer orders, order details, tracking, cancellation and refund requests.
- `storeVisitApi.js`: stores, slots and visit bookings.

## Backend-specific contract notes

- Registration returns `accessToken`, `refreshToken`, `tokenType`, `role`; it does not return a user object. The auth client attempts `GET /users/me` using the returned access token.
- Login is `POST /auth/login` with `{email}`, followed by `POST /auth/verify-login` with `{email, otp}`.
- OTP resend is not a separate backend endpoint; the frontend repeats `/auth/login` after its resend cooldown.
- Product `price` is the backend selling price and `mrp` is the original price. The existing UI's `price` field is normalized to MRP and `sellingPrice` retains the selling price for display compatibility. Verify discount arithmetic against the product data before launch.
- Product detail list-like fields are emitted as raw JSON strings by the backend; the frontend normalizes them to arrays.
- Cart requests require `userId` as a query parameter and `AddCartItemRequest` requires `variantId` and `quantity`. Pet/owner option values must match the backend enum/validation values.
- Checkout uses the authenticated user and accepts `{addressId, couponCode}`. It consumes the backend cart; it does not accept frontend line items.
- Orders are listed using `GET /orders/customer/{email}`. The existing order hook now supplies the authenticated user's email.
- Refund request is available through `POST /orders/{id}/refunds`. A return/exchange API and review API are not present in the supplied backend controllers.
- Store visit endpoints require a `userId` query parameter for user-specific booking operations.

## Important remaining UI integration work

The API clients are provided, but not every existing screen has been migrated from its local/mock state to these clients yet. In particular, the current CartProvider and AddressProvider still maintain local state; connect their actions to `cartApi.js` and `addressApi.js` before treating cart and address flows as live. Product review UI remains local because no review controller exists. Return/exchange UI must remain unavailable until the backend exposes corresponding endpoints.

## Backend CORS

The supplied backend has `@CrossOrigin` declarations limited to `http://localhost:3000` on some controllers, while Vite normally runs on `http://localhost:5173`. Configure global Spring CORS to allow the actual frontend origin, including your deployed frontend domain. Do not rely on controller-specific CORS annotations alone.
