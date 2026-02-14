#### 📑 Documentation Properties

Each path block uses the following structure to document the UDP request:

| Property        | Type    | Description                                                               |
|:----------------|:--------|:--------------------------------------------------------------------------|
| description     | string  | A human-readable description of the request's purpose.                    |
| takeoffPort     | integer | The source (sender) UDP port.                                             |
| landingPort     | integer | The destination (receiver) UDP port.                                      |
| parameters      | object  | (Nullable) Structure to define query parameters associated with the path. |
| sentPayload     | object  | (Nullable) Definition of the sent datagram content.                       |
| receivedPayload | object  | (Nullable) Definition of the received datagram content.                   |
