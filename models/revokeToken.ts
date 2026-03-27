
const revokedTokens: Set<string> = new Set()

/**
 * Adds a token to the revoked token list.
 *
 * @param token - JWT token that should no longer be accepted.
 * @returns Nothing.
 */
export const addRevokeToken = (token: string): void => {
    revokedTokens.add(token)
}

/**
 * Checks whether a token has been revoked.
 *
 * @param token - JWT token to validate.
 * @returns True when the token is revoked, otherwise false.
 */
export const istokenRevoked = (token: string): boolean => {
    return revokedTokens.has(token)
}