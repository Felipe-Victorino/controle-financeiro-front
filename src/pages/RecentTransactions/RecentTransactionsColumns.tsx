import {Link as ChakraLink, Text} from "@chakra-ui/react"
import type {DataColumn} from "@/components/ui/DataTable/DataTable.tsx";
import type {TransactionResponseValues} from "@/types/ServerResponseDTO.ts";
import {formatDateOnly} from "@/utils/format.ts";
import {Link} from "react-router-dom";
import {AmountText} from "@/components/ui/AmountText/AmountText.tsx";

export const recentTransactionColumns: DataColumn<TransactionResponseValues>[] = [
    {header: "Data", cell: (t) => formatDateOnly(t.dateTransaction)},
    {header: "Descrição", cell: (t) => <Text maxW="xs" truncate>{t.description || "-"}</Text>},
    {
        header: "Carteira",
        cell: (t) => (
            <ChakraLink asChild>
                <Link to={`/wallets/${t.walletId}/transactions`}>{t.walletName}</Link>
            </ChakraLink>
        ),
    },
    {header: "Categoria", hideBelow: "md", cell: (t) => t.categoryName},
    {header: "Valor", align: "end", cell: (t) => <AmountText type={t.type} value={t.value}/>},
];
