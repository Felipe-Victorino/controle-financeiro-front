import BaseService from "@/services/BaseService.ts";
import type {BalanceResponseValues, TransactionResponseValues} from "@/types/ServerResponseDTO.ts";
import type {ExportParams} from "@/types/ExportParams.ts";


export class UserTransactionService extends BaseService {
    static #instance: UserTransactionService;

    private constructor() {
        super('/transactions');
    }

    public static get instance() {
        if (!UserTransactionService.#instance) {
            UserTransactionService.#instance = new UserTransactionService();
        }
        return UserTransactionService.#instance;
    }

    recent(limit: number) {
        return this.get<TransactionResponseValues[]>(`recent?limit=${limit}`);
    }

    balance() {
        return this.get<BalanceResponseValues>("balance");
    }


    exportFile(params: ExportParams) {
        return this.getBlob("export", params);   // GET /transactions/export?...
    }
}