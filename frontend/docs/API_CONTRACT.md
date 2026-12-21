# API contract

Base URL is configured on the frontend with `VITE_API_BASE_URL`. All paths below are relative to it.

## General rules

- Content type is JSON.
- Prices are numbers in INR.
- Dates use the format yyyy-MM-dd.
- Frontend runs at http://localhost:5173 in development, so CORS must allow this origin.
- Page numbers are 1-based. If the backend uses 0-based pages, tell the frontend team so the API layer can be adjusted.
- On failure, return a non-2xx status code. The frontend shows a generic error message.

## List products

GET /products

### Query parameters

| Name | Type | Required | Values |
| --- | --- | --- | --- |
| page | number | yes | 1-based page number |
| size | number | yes | items per page |
| sort | string | yes | featured, newest, priceLowToHigh, priceHighToLow |
| category | string | no | accessories, evening, everyday, festive, monsoon, party, resort, wedding, winter, workwear |
| audience | string | no | men, women, pets, twin |
| twinFor | string | no | men, women. Used with audience=twin |
| petType | string | no | dog, kitten. Used with audience=pets |

When a parameter is not sent, do not filter by it.

### Filter combinations used by the frontend

| Page | Query |
| --- | --- |
| All products | no audience |
| Men | audience=men |
| Men twinning (men + pets) | audience=twin&twinFor=men |
| Women | audience=women |
| Women twinning (women + pets) | audience=twin&twinFor=women |
| All twinning | audience=twin |
| All pets | audience=pets |
| Dogs | audience=pets&petType=dog |
| Kittens | audience=pets&petType=kitten |

### Response 200

```json
{
  "items": [
    {
      "id": 2,
      "name": "Twin Ivory Kurta Duo",
      "brand": "Rana & Sons",
      "image": "https://example.com/images/product-2.jpg",
      "price": 17999,
      "discountPercent": 22,
      "badge": "new",
      "category": "festive",
      "audience": "twin",
      "twinFor": "men",
      "petType": "dog",
      "colourCount": 3,
      "rating": 4.5,
      "createdAt": "2026-12-04"
    }
  ],
  "totalItems": 29,
  "totalPages": 2,
  "page": 1
}
```

### Product fields

| Field | Type | Notes |
| --- | --- | --- |
| id | number | unique |
| name | string | |
| brand | string | |
| image | string | full image URL, main image |
| price | number | original price before discount |
| discountPercent | number | 0 when there is no discount |
| badge | string or null | new, bestseller, twin edit |
| category | string | one of the category values |
| audience | string | men, women, pets, twin |
| twinFor | string or null | men or women for twin products, null for others |
| petType | string or null | dog or kitten for pets and twin products, null for men and women products |
| colourCount | number | |
| rating | number | 0 to 5 |
| createdAt | string | used for newest sort |

### Sorting rules

- featured: backend default order
- newest: createdAt descending
- priceLowToHigh: final price ascending
- priceHighToLow: final price descending

Final price = price - (price * discountPercent / 100)

## Get product details

GET /products/{id}

Returns 404 when the product does not exist.

### Response 200

Same fields as the list item, plus the fields below.

```json
{
  "id": 2,
  "name": "Twin Ivory Kurta Duo",
  "brand": "Rana & Sons",
  "image": "https://example.com/images/product-2.jpg",
  "price": 17999,
  "discountPercent": 22,
  "badge": "new",
  "category": "festive",
  "audience": "twin",
  "twinFor": "men",
  "petType": "dog",
  "colourCount": 3,
  "rating": 4.5,
  "createdAt": "2026-12-04",
  "images": [
    "https://example.com/images/product-2.jpg",
    "https://example.com/images/product-2-2.jpg"
  ],
  "description": "A carefully finished piece made in limited runs.",
  "humanSizes": ["S", "M", "L", "XL"],
  "petSizes": ["XS", "S", "M", "L"],
  "petCuts": ["male", "female"],
  "highlights": ["Hand-finished in limited runs"]
}
```

### Detail fields

| Field | Type | Notes |
| --- | --- | --- |
| images | string[] | gallery images, first one is the main image |
| description | string | |
| humanSizes | string[] | empty for pet products |
| petSizes | string[] | empty for men and women products |
| petCuts | string[] | male, female. Empty for men and women products. The frontend shows them as "Male dog / Female dog" or "Male kitten / Female kitten" using petType |
| highlights | string[] | short bullet points |

### Where this contract lives in the frontend

`src/api/contracts/productContract.js`. If this document changes, update that file too.