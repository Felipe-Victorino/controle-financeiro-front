import PageContainer from "@/components/ui/Containers/PageContainer.tsx";
import DashboardContainer from "@/components/ui/Containers/DashboardContainer.tsx";
import DashboardTitle from "@/components/ui/DashboardTitle/DashboardTitle.tsx";
import {useRecentTransactions} from "@/hooks/useRecentTransactions.ts";
import DataTable from "@/components/ui/DataTable/DataTable.tsx";
import {recentTransactionColumns} from "@/pages/RecentTransactions/RecentTransactionsColumns.tsx";
import {Button, Spinner, VStack, Text, Separator} from "@chakra-ui/react";
import AiSummaryBox from "@/components/ui/DataCards/Summaries/AiSummaryBox.tsx";

const PageRecentTransactions = () => {
    const {transactions, isLoading, error, reload} = useRecentTransactions(50);

    return (
        <PageContainer>
            <DashboardContainer
                dashHeader={
                    <DashboardTitle name="Transações recentes" body="Suas últimas transações em todas as carteiras."/>
                }
            >
                <AiSummaryBox/>

                <Separator/>

                <DataTable

                    items={transactions}
                    columns={recentTransactionColumns}
                    rowKey={(t) => t.id}
                    empty={
                        isLoading ? <Spinner/> : error ? (
                            <VStack>Não foi possível carregar. <Button onClick={reload}>Tentar
                                novamente</Button></VStack>
                        ) : (
                            <Text>Nenhuma transação ainda.</Text>
                        )
                    }
                />


            </DashboardContainer>
        </PageContainer>
    );
};

export default PageRecentTransactions;