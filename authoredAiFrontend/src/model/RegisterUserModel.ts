export interface RegisterUser {
    name: string,
    email: string,
    password: string,
    role: "User" | "Admin";
}

export interface User {
    id: number,
    name: string,
    email: string,
    role: "User" | "Admin";
}

export interface UserUpdate {
    role: "user" | "admin";
}