import axios, { type AxiosRequestConfig } from "axios";
import { API_URL } from "../config";

export default async function request<T>(
    config: AxiosRequestConfig,
): Promise<T> {
    const apiCilent = axios.create({
        baseURL: API_URL,
        timeout: 1000,
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
    });

    const response = await apiCilent.request<T>(config);
    return response.data as T;
}

