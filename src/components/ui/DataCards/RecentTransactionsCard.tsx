import {Button, Card, HStack, Spinner, VStack, Text, StackSeparator, Box, Link as ChakraLink} from "@chakra-ui/react";
import {formatDateOnly} from "@/utils/format.ts";
import {AmountText} from "@/components/ui/AmountText/AmountText.tsx";
import {Link} from "react-router-dom";
import {useRecentTransactions} from "@/hooks/useRecentTransactions.ts";


const RecentTransactionsCard = () => {
    const {transactions, isLoading, error, reload} = useRecentTransactions(5);

    // @ts-ignore
    // @ts-ignore
    return (
        <Card.Root>
            <Card.Header>
                <HStack justify="space-between">
                    <Card.Title>Transações recentes</Card.Title>
                    <Button size="xs" variant="ghost" asChild>
                        <ChakraLink>
                            <Link to="/recent-transactions">Ver todas</Link>
                        </ChakraLink>
                    </Button>
                </HStack>
            </Card.Header>
            <Card.Body>
                {isLoading ? (
                    <Spinner/>
                ) : error ? (
                    <VStack>
                        Não foi possível carregar.
                        <Button size="xs" onClick={reload}>Tentar novamente</Button>
                    </VStack>
                ) : transactions.length === 0 ? (
                    <Text color="fg.muted">Nenhuma transação ainda.</Text>
                ) : (
                    <VStack align="stretch" gap="3" separator={<StackSeparator/>}>
                        {transactions.map((t) => (
                            <HStack key={t.id} justify="space-between" gap="4">
                                <Box minW="0">
                                    <Text fontWeight="medium" truncate>{t.description || t.categoryName}</Text>
                                    <Text fontSize="xs" color="fg.muted" truncate>
                                        {t.walletName} · {formatDateOnly(t.dateTransaction)}
                                    </Text>
                                </Box>
                                <AmountText type={t.type} value={t.value}/>
                            </HStack>
                        ))}
                    </VStack>
                )}
            </Card.Body>
        </Card.Root>
    );
}

export default RecentTransactionsCard;
