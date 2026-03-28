export type Role = "ADMIN" | "USER";

export type AuthUser = {
    id: string;
    name: string;
    email: string;
    roles: Role[];
};

export type LoginRequest = {
    username: string;
    password: string;
};

export type LoginResponse = {
    accessToken: string;
    refreshToken: string;
    user: AuthUser;
};

export type RefreshTokenResponse = {
    accessToken: string;
    refreshToken: string;
};