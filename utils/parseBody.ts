import type { IncomingMessage } from "node:http";
import { StringDecoder } from "node:string_decoder";

/**
 * Reads and parses the JSON body from an incoming HTTP request.
 *
 * @param req - Incoming HTTP request stream.
 * @returns A promise that resolves with the parsed body object, or rejects
 * when the payload is not valid JSON.
 */
export const parseBody = (req: IncomingMessage): Promise<any> => {
    return new Promise((resolve, reject) => {
        const decoder = new StringDecoder("utf-8")
        let buffer = ""

        req.on("data", (chunck) => {
        buffer = decoder.write(chunck)})

        req.on("end", () => {
            try {
                resolve(JSON.parse(buffer))
            } catch (error) {
                reject(error)
            }
        })
    })
}

//marshall() / unmarshal()