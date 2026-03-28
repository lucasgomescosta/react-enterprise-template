export class AppError extends Error {
    constructor(
        public message: string,
        public status?: number,
        public details?: unknown
    ) {
        super(message);
        this.name = "AppError";
    }
}