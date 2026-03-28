import axios from "axios";
import { env } from "../shared/constants/env";

export const api = axios.create({
    baseURL: env.apiUrl,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
    },
});