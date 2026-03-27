
const revokedTokens: Set<string> = new Set()

export const addRevokeToken = (token: string): void => {
    revokedTokens.add(token)
}

export const istokenRevoked = (token: string): boolean => {
    return revokedTokens.has(token)
}