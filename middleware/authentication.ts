import { verify, type JwtPayload } from "jsonwebtoken";
import type { IncomingMessage, ServerResponse } from "node:http";
import { istokenRevoked } from "../models";
import { config } from "../config";

export interface AuthenticatedRequest extends IncomingMessage {
    user?: JwtPayload | string,
}

/**
 * Validates the bearer token from the Authorization header.
 * It blocks requests with missing, revoked, or invalid tokens and
 * attaches the decoded token payload to the request when valid.
 *
 * @param req - Incoming HTTP request that may contain the token header.
 * @param res - HTTP response used to return authentication errors.
 * @returns True when authentication succeeds, otherwise false.
 */
export const authenticateToken = async (
    req: AuthenticatedRequest,
    res: ServerResponse
): Promise<boolean> => {
    const authHeader = req.headers["authorization"]
    const token = authHeader && authHeader.split(" ")[1]
    //["Bearer", "sjdhkasdhsjkadhaskhdsakjd"]

    if(!token){
        res.statusCode = 401
        res.end(JSON.stringify({ message: "Unauthorized" }))
        return false
    }

    if(istokenRevoked(token)){
        res.statusCode = 403
        res.end(JSON.stringify({ message: "Forbiden"}))
        return false
    }

    try{
        const decoded = verify(token, config.jwtSecret)
        req.user = decoded
        return true
    } catch(_err){
        res.statusCode = 403
        res.end(JSON.stringify({ message: "Forbiden"}))
        return false
    }


}