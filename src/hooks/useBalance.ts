import type {BalanceResponseValues} from "@/types/ServerResponseDTO.ts";
import {useRequest} from "@/hooks/useRequest.ts";
import {useEffect} from "react";
import {TransactionService} from "@/services/TransactionService.ts";
import {UserTransactionService} from "@/services/UserTransactionService.ts";

export const useBalance = (walletId?: string, reloadSignal?: unknown) => {
    const request = useRequest<BalanceResponseValues>();

    const load = () =>
        request.run(async () =>
            (walletId
                    ? await TransactionService.instance.balance(walletId)
                    : await UserTransactionService.instance.balance()
            ).data
        );

    useEffect(() => {
        void load();
    }, [walletId, reloadSignal]);

    const isLoading = request.loading || (request.data === null && !request.error);
    return {balance: request.data, isLoading, error: request.error, reload: load};
};