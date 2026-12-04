import BaseService from "@/services/BaseService.ts";

export class GeminiService extends BaseService {

    static #instance: GeminiService;

    private constructor() {
        super('/ai');
    }

    public static get instance() {
        if (!GeminiService.#instance) {
            this.#instance = new GeminiService();
        }

        return this.#instance;
    }

    async getTransactionSummary() {
        return await this.get("summary")
    }
}