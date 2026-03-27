import { compare, hash } from "bcrypt";
import { email, minLength, object, pipe, string, type InferInput } from "valibot";

const emailSchema = pipe(string(), email())
const passwordSchema = pipe(string(), minLength(6))

export const authSchema = object({
    email: emailSchema,
    password: passwordSchema
})

export enum Role {
    "ADMIN" = "admin",
    "USER" = "user"
}

export type User = InferInput<typeof authSchema> & {
    id: number;
    role: Role;
    refreshToken?: string 
}

const users: Map<string, User> = new Map();


/**
 * Creates a new user with the given email and password
 * The password is hashed before storing
 * 
 * @param {string} email - The email of the user
 * @param {string} passwor - The password of the user
 * @returns {Promisse<User>} - The create user
 */
export const createUser = async(
  email: string,
  password: string  
): Promise<User> => {
    const hashPassword = await hash(password, 10)

    const newUser: User = {
        id: Date.now(), 
        email, 
        password: hashPassword,
        role: Role.USER
    }

users.set(email, newUser);
return newUser
}

/**
 * Finds a user by their given email.
 * 
 * @param {string} email - The email of the user
 * @return {User | undefined} - The user if found, otherwise undefined
 */
export const findUserByEmail = (email: string): User | undefined => {
    return users.get(email)
}

/**
 * Validates a user's password.
 * 
 * @param {User} user - The user who's password is to be validated
 * @param {string} password - The password to be validated
 * @return {Promise<boolean>} - True if the password is valid, otherwise false
 */
export const validatePasswod = async (
    user: User,
    password: string
): Promise<boolean> => {
    return compare(password, user.password)
}
/**
 * Revoke token
 * 
 * @param {string} email - The email of hte user to revoke the token
 * @return {boolean} - True if hte token is revoked, otherwise false.
 */
export const revokeUserToken = (email: string): boolean => {
    const foundUser = users.get(email);

    if(!foundUser){
        return false
    }

    users.set(email, {...foundUser, refreshToken: undefined})
    return true
}