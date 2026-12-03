import {useRequest} from "@/hooks/useRequest.ts";
import type {TransactionResponseValues} from "@/types/ServerResponseDTO.ts";
import {toaster} from "@/components/ui/toaster.tsx";
import {UserTransactionService} from "@/services/UserTransactionService.ts";
import {useEffect} from "react";

export const useRecentTransactions = (limit: number) => {
    const request = useRequest<TransactionResponseValues[]>((err) =>
        toaster.create({type: "error", title: err.message, duration: 3000}),
    );

    const load = () =>
        request.run(async () => (await UserTransactionService.instance.recent(limit)).data);

    useEffect(() => {
        void load();
    }, [limit]);

    const isLoading = request.loading || (request.data === null && !request.error);
    return {transactions: request.data ?? [], isLoading, error: request.error, reload: load};
};