### 🔍 Details of Complex Properties

A. parameters
Defines the request parameters (query params). The key is the parameter name.

```YAML
parameters:
    client_id:
        type: string
        description: The unique ID of the client sending the request.
    timeout_sec:
        type: number
        description: Requested timeout in seconds.
```

B. `sentPayload` / `receivedPayload`

Defines the structure of the exchanged payload (datagram).

| Property   | Description                                                                                  |
|:-----------|:---------------------------------------------------------------------------------------------|
| type       | Payload type (json, binary, text).                                                           |
| endianness | (Required if type: binary) Byte order (big-endian, little-endian, middle-endian).            |
| body       | Structure of the payload body (schema definition).                                           |
| example    | (Nullable) A string containing a payload example.                                            |

Payload body structure (Payload Schema)

| Payload type | Body structure     | Notes                                                    |
|:-------------|:-------------------|:---------------------------------------------------------|
| **text**     | (Nullable)         | Assumes a simple string. Body is null.                   |
| **binary**   | Array of objects   | Each object defines a sequential binary field.           |
| **json**     | Object schema      | Defines the JSON structure (see below).                  |

Binary body details: an array where items are objects with:

- `fieldName`: `string`
- `dataType`: `uint8`, `int16`, `float32`, `string`
- `length`: (if `string`) length as integer
- `encoding`: (if `string`) e.g. "utf-8"

JSON `body` details: Recursive object where keys are property names:

- `type`: `string`, `number`, `boolean`, `array`, `json`
- `items`: (if array) item definition object.
- `properties`: (if json) nested properties definition object.
