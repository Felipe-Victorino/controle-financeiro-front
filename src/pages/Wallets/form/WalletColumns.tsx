// features/wallets/walletColumns.tsx
import {Text} from "@chakra-ui/react";
import type {DataColumn} from "@/components/ui/DataTable/DataTable";

import {formatDate} from "@/utils/format";
import type {WalletResponseValues} from "@/types/ServerResponseDTO.ts";

export const walletColumns: DataColumn<WalletResponseValues>[] = [
    {header: "Nome", cell: (w) => <Text fontWeight="medium">{w.name}</Text>},
    {header: "Descrição", hideBelow: "md", cell: (w) => <Text maxW="xs" truncate>{w.description || "-"}</Text>},
    {header: "Proprietário", hideBelow: "lg", cell: (w) => w.ownerEmail},
    {header: "Membros", align: "center", cell: (w) => w.memberEmails.length},
    {header: "Criada em", hideBelow: "xl", cell: (w) => formatDate(w.createdIn)},
];