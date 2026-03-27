import { verify, type JwtPayload } from "jsonwebtoken";
import type { IncomingMessage, ServerResponse } from "node:http";
import { istokenRevoked } from "../models";
import { config } from "../config";

export interface AuthenticatedRequest extends IncomingMessage {
    user?: JwtPayload | string,
}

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