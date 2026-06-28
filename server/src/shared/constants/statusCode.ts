export enum StatusCode {
    // SUCCESS
    OK                    = 200,    // 200 OK: The request succeeded, and the server returned the expected data.
    CREATED               = 201,    // 201 Created: The request succeeded, and a new resource was successfully generated.
    NO_CONTENT            = 204,    // 204 No Content: The action succeeded, but there is no data payload to return

    // REDIRECTION
    MOVED_PERMANENTLY     = 301,    // 301 Moved Permanently: The requested resource has been assigned a new permanent URL.
    FOUND                 = 302,    // 302 Found: The resource resides temporarily under a different URL.
    NOT_MODIFIED          = 304,    // 304 Not Modified: Tells the client that the cached version of the resource is still valid.

    // CLIENT ERROR
    BAD_REQUEST           = 400,    // 400 Bad Request: The server cannot process the request due to a client-side syntax error.
    UNAUTHORIZED          = 401,    // 401 Unauthorized: Authentication is required and has failed or has not yet been provided.
    FORBIDDEN             = 403,    // 403 Forbidden: The server understands who you are, but you do not have permission to access the resource.
    NOT_FOUND             = 404,    // 404 Not Found: The server cannot find the requested URL; this is the most famous error code on the internet.
    TOO_MANY_REQUESTS     = 429,    // 429 Too Many Requests: The user has sent too many requests in a given amount of time (rate-limiting)

    // SERVER ERROR
    INTERNAL_SERVER_ERROR = 500,    // 500 Internal Server Error: A generic catch-all error indicating the server encountered an unexpected condition.
    BAD_GATEWAY           = 502,    // 502 Bad Gateway: An edge server or proxy received an invalid response from the upstream application server.
    SERVICE_UNAVAILABLE   = 503,    // 503 Service Unavailable: The server cannot handle the request because it is overloaded or down for maintenance.
    GATEWAY_TIMEOUT       = 504,    // 504 Gateway Timeout: The proxy server did not receive a timely response from the upstream server
}