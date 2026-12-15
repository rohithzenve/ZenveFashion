# Product API contract

## List products

GET /api/products

### Query parameters

| Name | Type | Required | Values |
| --- | --- | --- | --- |
| page | number | yes | 1-based page number |
| size | number | yes | items per page |
| sort | string | yes | featured, newest, priceLowToHigh, priceHighToLow |
| category | string | no | accessories, evening, everyday, festive, monsoon, party, resort, wedding, winter, workwear |
| audience | string | no | people, pets, twin |

When category or audience is not sent, return all.

### Response 200

{
  "items": [
    {
      "id": 1,
      "name": "Champagne Sequin Anarkali",
      "brand": "House of Kavya",
      "image": "https://example.com/images/product-1.jpg",
      "price": 34999,
      "discountPercent": 20,
      "badge": "new",
      "category": "wedding",
      "audience": "people",
      "colourCount": 3,
      "rating": 4.8,
      "createdAt": "2026-12-05"
    }
  ],
  "totalItems": 26,
  "totalPages": 2,
  "page": 1
}

### Product fields

| Field | Type | Notes |
| --- | --- | --- |
| id | number | unique |
| name | string | |
| brand | string | |
| image | string | full image URL |
| price | number | original price in INR, before discount |
| discountPercent | number | 0 when no discount |
| badge | string or null | new, bestseller, twin edit |
| category | string | one of the category values |
| audience | string | people, pets, twin |
| colourCount | number | |
| rating | number | 0 to 5 |
| createdAt | string | yyyy-MM-dd, used for newest sort |

### Sorting rules

- featured: backend default order
- newest: createdAt descending
- priceLowToHigh: final price ascending, where final price = price - (price * discountPercent / 100)
- priceHighToLow: final price descending