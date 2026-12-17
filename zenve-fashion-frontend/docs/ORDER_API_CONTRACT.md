# Order API contract

Base URL is configured on the frontend with `VITE_API_BASE_URL`.

## Place an order

POST /orders

### Request body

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

### Request fields

| Field | Type | Notes |
| --- | --- | --- |
| items | array | at least one item |
| items[].productId | number | |
| items[].quantity | number | 1 to 10 |
| items[].size | string | empty string when the product has no human sizes |
| items[].petSize | string | empty string when the product has no pet sizes |
| items[].petType | string | dog, kitten or empty string |
| items[].petCut | string | male, female or empty string |
| address | object | delivery address snapshot |
| address.type | string | home, work, other |
| promoCode | string or null | |
| paymentMethod | string | upi, card, cod |

### Important rules

- The frontend never sends card numbers, CVV or UPI IDs. Online payments must be handled by the payment gateway.
- The backend must calculate prices, discounts, promo discount and delivery fee itself. Prices sent by the frontend are not trusted.
- Final price of an item = price - (price * discountPercent / 100).

### Response 201

```json
{
  "orderId": "ORD1001",
  "status": "placed",
  "placedAt": "2026-12-17T10:30:00.000Z",
  "paymentMethod": "cod",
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
      "productId": 2,
      "name": "Twin Ivory Kurta Duo",
      "image": "https://example.com/images/product-2.jpg",
      "quantity": 1,
      "size": "L",
      "petSize": "S",
      "petType": "dog",
      "petCut": "female",
      "unitPrice": 14039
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
  }
}
```

### Errors

- 400 when validation fails, for example an empty items list or an invalid promo code.

### Where this contract lives in the frontend

`src/api/contracts/orderContract.js`. If this document changes, update that file too.