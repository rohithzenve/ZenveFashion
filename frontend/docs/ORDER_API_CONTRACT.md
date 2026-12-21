# Order API contract

Base URL is configured on the frontend with `VITE_API_BASE_URL`.

## Order statuses

placed, packed, shipped, out_for_delivery, delivered, cancelled

## Place an order

POST /orders

Request body

```json
{
  "items": [
    {
      "productId": 2,
      "quantity": 1,
      "size": "L",
      "petSize": "S",
      "petType": "dog",
      "petCut": "female"
    }
  ],
  "address": {
    "fullName": "Sample Name",
    "phone": "9876543210",
    "pincode": "560041",
    "addressLine": "12, Sample Street, Jayanagar",
    "city": "Bengaluru",
    "state": "Karnataka",
    "type": "home"
  },
  "promoCode": null,
  "paymentMethod": "cod"
}
```

Rules

- The frontend never sends card numbers, CVV or UPI IDs. Online payments must be handled by the payment gateway.
- The backend must calculate prices, discounts, promo discount and delivery fee itself.
- Final price of an item = price - (price * discountPercent / 100).

Response 201: the order object described below.

## Order object

```json
{
  "orderId": "ORD1001",
  "status": "shipped",
  "placedAt": "2026-12-16T10:30:00.000Z",
  "deliveredAt": null,
  "cancelledAt": null,
  "cancellationReason": null,
  "paymentMethod": "cod",
  "estimatedDelivery": {
    "from": "2026-12-19T10:30:00.000Z",
    "to": "2026-12-21T10:30:00.000Z"
  },
  "address": {
    "fullName": "Sample Name",
    "phone": "9876543210",
    "pincode": "560041",
    "addressLine": "12, Sample Street, Jayanagar",
    "city": "Bengaluru",
    "state": "Karnataka",
    "type": "home"
  },
  "items": [
    {
      "itemId": "ORD1001-1",
      "productId": 2,
      "name": "Twin Ivory Kurta Duo",
      "brand": "Rana & Sons",
      "image": "https://example.com/images/product-2.jpg",
      "quantity": 1,
      "size": "L",
      "petSize": "S",
      "petType": "dog",
      "petCut": "female",
      "price": 17999,
      "discountPercent": 22,
      "unitPrice": 14039,
      "isReviewed": false
    }
  ],
  "summary": {
    "itemCount": 1,
    "mrpTotal": 17999,
    "discount": 3960,
    "promoCode": "",
    "promoDiscount": 0,
    "deliveryFee": 0,
    "total": 14039
  },
  "trackingEvents": [
    {
      "status": "placed",
      "label": "Order placed",
      "description": "We have received your order.",
      "at": "2026-12-16T10:30:00.000Z"
    }
  ],
  "returns": [],
  "refund": null
}
```

Notes

- trackingEvents contains only the stages already reached, in order. For cancelled orders it contains placed and cancelled.
- items[].isReviewed is true when the logged in customer already reviewed the product for this order.
- refund is null for cash on delivery orders that were cancelled, otherwise `{ "amount": 14039, "method": "Original payment method", "status": "initiated" }`.
- returns[] item: `{ returnId, itemId, type (return or exchange), reason, comment, status, requestedAt, refundAmount, refundMethod }`.

## List orders

GET /orders

Returns an array of order objects, newest first, for the logged in customer.

## Get an order

GET /orders/{orderId}

Returns an order object, or 404.

## Cancel an order

POST /orders/{orderId}/cancel

Body: `{ "reason": "Ordered by mistake" }`

Allowed only while status is placed or packed. Returns the updated order, or 400 when cancellation is no longer possible.

## Change the delivery address

PATCH /orders/{orderId}/address

Body: address object (same fields as in the place order request).

Allowed only while status is placed or packed. Returns the updated order, or 400.

## Request a return or exchange

POST /orders/{orderId}/returns

Body: `{ "itemId": "ORD1001-1", "type": "return", "reason": "Size is too small", "comment": "" }`

Allowed only for delivered orders within 7 days of delivery, once per item. Returns the updated order, or 400.

## Write a product review

POST /products/{productId}/reviews

Body: `{ "orderId": "ORD1001", "rating": 5, "title": "Great fit", "body": "Fits exactly as the size guide said." }`

Allowed only for delivered orders that contain the product. After this the item shows `isReviewed: true`.

### Where this contract lives in the frontend

`src/api/contracts/orderContract.js`. If this document changes, update that file too.