# ReconcileFlow API Documentation

> Standardized endpoints for Stripe-to-QuickBooks reconciliation.

## Base URL
`/api`

## Authentication
All endpoints require a valid Supabase session cookie or `Authorization: Bearer <token>` header.

## Response Format
The API follows the **Envelope Pattern** for all JSON responses:

### Success
```json
{
  "success": true,
  "data": { ... }
}
```

### Error
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "requestId": "uuid-v4",
    "details": { ... }
  }
}
```

---

## Endpoints

### 1. Convert Stripe to QBO
Analyzes a Stripe CSV export and generates a QuickBooks-compatible CSV.

*   **URL**: `/api/stripe-to-qbo`
*   **Method**: `POST`
*   **Content-Type**: `multipart/form-data`
*   **Body**:
    *   `file`: The Stripe CSV file.
*   **Success Response**:
    *   **Status**: `200 OK`
    *   **Content-Type**: `text/csv`
    *   **Headers**:
        *   `X-Balance-Valid`: Boolean (Shadow Audit result)
        *   `X-Discrepancy-Count`: Number of discrepancies found
*   **Error Response**:
    *   **Status**: `422 Unprocessable Entity` (Invalid CSV format)
    *   **Status**: `401 Unauthorized`

### 2. Process Conversion
Triggers the backend processing for a previously uploaded conversion.

*   **URL**: `/api/conversions/[id]/process`
*   **Method**: `POST`
*   **Body**:
    ```json
    { "confirm": true }
    ```
*   **Success Response**:
    *   **Status**: `200 OK`
    *   **Data**:
        ```json
        {
          "downloadUrl": "...",
          "fileName": "...",
          "summary": { "totalRows": 100, ... }
        }
        ```

---

## Error Codes

| Code | Description | HTTP Status |
|------|-------------|-------------|
| `UNAUTHORIZED` | Missing or invalid authentication | 401 |
| `VALIDATION_ERROR` | File format or data validation failed | 422 |
| `NOT_FOUND` | Resource not found or no permission | 404 |
| `CONVERSION_FAILED` | Internal processing error | 500 |

---

> **Note**: For privacy reasons, no financial data is persisted beyond the processing window.
