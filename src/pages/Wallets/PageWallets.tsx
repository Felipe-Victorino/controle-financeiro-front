// pages/PageWallets.tsx
import {useEffect, useState} from "react";
import {Link as RouterLink} from "react-router-dom";
import {Button, Icon, Spinner, VStack} from "@chakra-ui/react";
import {BiSolidChess} from "react-icons/bi";
import PageContainer from "@/components/ui/Containers/PageContainer.tsx";
import DashboardContainer from "@/components/ui/Containers/DashboardContainer.tsx";
import DashboardTitle from "@/components/ui/DashboardTitle/DashboardTitle.tsx";
import {toaster} from "@/components/ui/toaster.tsx";
import {useRequest} from "@/hooks/useRequest.ts";
import AuthService from "@/services/AuthService.ts";
import {WalletService} from "@/services/WalletService.ts";
import type {WalletResponseValues} from "@/types/ServerResponseDTO.ts";
import DataTable from "@/components/ui/DataTable/DataTable.tsx";
import {walletColumns} from "@/pages/Wallets/form/WalletColumns.tsx";
import WalletsForm from "@/pages/Wallets/form/WalletsForm.tsx";
import {ModalDialog} from "@/components/ui/ModalDialog/ModalDialog.tsx";
import {ConfirmDialog} from "@/components/ui/ModalDialog/ConfirmDialog.tsx";
import {WalletMembersDialog} from "@/pages/Wallets/form/WalletMembersDialog.tsx";
import {MdAdd, MdPerson} from "react-icons/md";
import {ExportMenu} from "@/components/ui/ExportMenu.tsx";


type DialogMode = "create" | "edit" | "delete" | "members" | null;

const PageWallets = () => {
    const toastError = (err: { message: string }) =>
        toaster.create({type: "error", title: err.message, duration: 3000});

    const wallets = useRequest<WalletResponseValues[]>(toastError);
    const [mode, setMode] = useState<DialogMode>(null);
    const [selected, setSelected] = useState<WalletResponseValues | null>(null);

    const currentEmail = AuthService.instance.getCurrentuser().email;
    const isOwner = (w: WalletResponseValues) => w.ownerEmail === currentEmail;

    const loadWallets = () =>
        wallets.run(async () => (await WalletService.instance.list()).data);

    useEffect(() => {
        void loadWallets();
    }, []);

    const isLoading = wallets.loading || (wallets.data === null && !wallets.error);

    const closeDialog = () => setMode(null);
    const handleOpenChange = (open: boolean) => {
        if (!open) closeDialog();
    };
    const open = (m: Exclude<DialogMode, null>, w: WalletResponseValues) => {
        setSelected(w);
        setMode(m);
    };
    const afterChange = () => {
        closeDialog();
        void loadWallets();
    };

    return (
        <PageContainer>
            <DashboardContainer
                dashHeader={
                    <DashboardTitle
                        name="Carteiras"
                        body="Crie carteiras, convide membros e acompanhe as transações de cada uma."
                    />
                }
            >
                <Button alignSelf="flex-start" onClick={() => setMode("create")}><Icon> <MdAdd/></Icon> Nova
                    carteira</Button>

                <DataTable
                    items={wallets.data ?? []}
                    columns={walletColumns}
                    rowKey={(w) => w.id}
                    canModify={isOwner}
                    onEdit={(w) => open("edit", w)}
                    onDelete={(w) => open("delete", w)}
                    rowActions={(w) => (
                        <>
                            <Button size="xs" variant="ghost" asChild>
                                <RouterLink to={`/wallets/${w.id}/transactions`}>
                                    Transações
                                </RouterLink>
                            </Button>
                            <Button size="xs" variant="ghost"
                                    onClick={() => open("members", w)}><Icon><MdPerson/></Icon>Membros</Button>
                            <ExportMenu walletId={w.id} label="Exportar"/>
                        </>
                    )}
                    empty={
                        isLoading ? (
                            <Spinner/>
                        ) : wallets.error ? (
                            <VStack>
                                Não foi possível carregar as carteiras.
                                <Button onClick={loadWallets}>Tentar novamente</Button>
                            </VStack>
                        ) : (
                            <VStack textAlign="center" fontWeight="medium">
                                <Icon><BiSolidChess/></Icon>
                                Você ainda não tem carteiras...
                            </VStack>
                        )
                    }
                />

                <ModalDialog
                    open={mode === "create"} onOpenChange={handleOpenChange}
                    title="Nova carteira" closeOnInteractOutside={false}
                >
                    <WalletsForm
                        initialValues={{name: "", description: ""}}
                        submitLabel="Criar carteira"
                        onSubmit={(v) => WalletService.instance.create(v)}
                        onSuccess={afterChange}
                    />
                </ModalDialog>

                <ModalDialog
                    open={mode === "edit"} onOpenChange={handleOpenChange}
                    title="Editar carteira" closeOnInteractOutside={false}
                >
                    {selected && (
                        <WalletsForm
                            key={selected.id}
                            initialValues={{name: selected.name, description: selected.description ?? ""}}
                            submitLabel="Salvar alterações"
                            onSubmit={(v) => WalletService.instance.update(selected.id, v)}
                            onSuccess={afterChange}
                        />
                    )}
                </ModalDialog>

                <ConfirmDialog
                    open={mode === "delete"} onOpenChange={handleOpenChange}
                    title="Excluir carteira"
                    description={`Excluir "${selected?.name}" também apaga todas as transações e remove todos os membros. Essa ação não pode ser desfeita.`}
                    confirmLabel="Excluir"
                    onConfirm={async () => {
                        if (!selected) return;
                        await WalletService.instance.remove(selected.id);
                        void loadWallets();
                    }}
                />

                <WalletMembersDialog
                    walletId={selected?.id ?? null}
                    open={mode === "members"}
                    onOpenChange={handleOpenChange}
                    canManage={selected ? isOwner(selected) : false}
                    onChanged={loadWallets}
                />
            </DashboardContainer>
        </PageContainer>
    );
};

export default PageWallets;