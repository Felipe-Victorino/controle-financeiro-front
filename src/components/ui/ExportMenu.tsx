// components/ui/ExportMenu.tsx
import {Button, Menu, Portal} from "@chakra-ui/react";
import {useRequest} from "@/hooks/useRequest";
import {toaster} from "@/components/ui/toaster.tsx";
import {UserTransactionService} from "@/services/UserTransactionService";
import {saveBlob} from "@/utils/download";
import type {ExportParams} from "@/types/ExportParams.ts";

interface ExportMenuProps {
    walletId?: string;
    categoryId?: number;
    type?: ExportParams["type"];   // defaults to expenses
    label?: string;
}

export const ExportMenu = ({walletId, categoryId, type = "EXPENSE", label = "Exportar"}: ExportMenuProps) => {
    const {loading, run} = useRequest((err) =>
        toaster.create({type: "error", title: err.message, duration: 3000}),
    );

    const download = (format: ExportParams["format"]) =>
        run(async () => {
            const res = await UserTransactionService.instance.exportFile({format, walletId, categoryId, type});
            saveBlob(res.data, `transacoes-${new Date().toLocaleDateString("sv-SE")}.${format}`);
        });

    return (
        <Menu.Root onSelect={(d) => void download(d.value as ExportParams["format"])}>
            <Menu.Trigger asChild>
                <Button size="xs" variant="outline" loading={loading}>{label}</Button>
            </Menu.Trigger>
            <Portal>
                <Menu.Positioner>
                    <Menu.Content>
                        <Menu.Item value="csv">Planilha (CSV)</Menu.Item>
                        <Menu.Item value="pdf">Documento (PDF)</Menu.Item>
                    </Menu.Content>
                </Menu.Positioner>
            </Portal>
        </Menu.Root>
    );
};