export enum HttpMethod{
    // Retrieve a resource without changing server state.
    "GET" = "get",
    // Create a new resource.
    "POST" = "post",
    // Replace an existing resource entirely.
    "PUT" = "put",
    // Apply partial updates to a resource.
    "PATCH" = "patch",
    // Remove a resource.
    "DELETE" = "delete",
    // Describe communication options for the target resource.
    "OPTIONS" = "options",
    // Retrieve headers only, without the response body.
    "HEAD" = "head",
    // Establish a tunnel to the server (commonly for proxies/TLS).
    "CONNECT" = "connect",
    // Perform a message loop-back test on the request path.
    "TRACE" = "trace",
}