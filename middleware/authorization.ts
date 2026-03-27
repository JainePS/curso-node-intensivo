import type { ServerResponse } from "node:http"
import type { AuthenticatedRequest } from "./authentication"
import type { User } from "../models"

/**
 * Creates a role-based authorization middleware.
 *
 * @param roles - Allowed roles for accessing the protected route.
 * @returns An async middleware that validates whether the authenticated user
 * has one of the allowed roles.
 */
export const authorizationRoles = (...roles: string[]) => {
    /**
     * Checks if the authenticated user role is allowed.
     *
     * @param req - Incoming authenticated request.
     * @param res - HTTP response used to return authorization errors.
     * @returns True when the user has permission, otherwise false.
     */
    return async (
        req: AuthenticatedRequest,
        res: ServerResponse
    ): Promise<boolean> => {
        const userRole = (req.user as User).role

        if(!userRole || !roles.includes(userRole)) {
            res.statusCode = 403,
            res.end(JSON.stringify({ message: "Forbiden"}))
            return false
        }

        return true
    }
}