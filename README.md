# Number to Words API

A REST API that converts numerical values into their English word equivalents. Supports both single numbers and arrays of numbers.

## Features

- Convert integers to English words
- Handle single numbers or arrays
- Support for negative numbers
- Proper English grammar and hyphenation
- RESTful JSON API

## Quick Start

```bash
# Install dependencies
npm install

# Run tests
npm test

# Start development server
npm run dev

```
- The API will be available at http://localhost:3000

# API Usage
## Convert Numbers
Endpoint: POST /convert

### Request:
``` bash
json
{
  "numbers": [123, 4567, 891011]
}
```
### Response:
``` bash
json
{
  "results": [
    "One Hundred and Twenty-Three",
    "Four Thousand, Five Hundred and Sixty-Seven", 
    "Eight Hundred and Ninety-One Thousand and Eleven"
  ]
}
```

## Health Check
Endpoint: GET /health

Response:

``` bash
json
{
  "status": "OK",
  "timestamp": "2023-09-15T10:30:00.000Z"
}
```
