// components/ui/DataCards/BalanceCard.tsx
import {Button, Card, HStack, Spinner, Stat, Text, VStack} from "@chakra-ui/react";
import {useBalance} from "@/hooks/useBalance.ts";
import {formatCurrency} from "@/utils/format.ts";

interface BalanceCardProps {
    title: string;
    walletId?: string;      // omitted = total across all wallets
    reloadSignal?: unknown; // change it to make the card fetch again
}

export const BalanceCard = ({title, walletId, reloadSignal}: BalanceCardProps) => {
    const {balance, isLoading, error, reload} = useBalance(walletId, reloadSignal);

    return (
        <Card.Root>
            <Card.Body>
                {isLoading ? (
                    <Spinner/>
                ) : error || !balance ? (
                    <VStack align="start">
                        <Text>Não foi possível carregar o saldo.</Text>
                        <Button size="xs" onClick={reload}>Tentar novamente</Button>
                    </VStack>
                ) : (
                    <Stat.Root>
                        <Stat.Label>{title}</Stat.Label>
                        <Stat.ValueText color={balance.balance < 0 ? "red.600" : undefined}>
                            {formatCurrency(balance.balance)}
                        </Stat.ValueText>
                        <Stat.HelpText>
                            <HStack gap="4">
                                <Text color="green.600">+ {formatCurrency(balance.receipts)}</Text>
                                <Text color="red.600">- {formatCurrency(balance.expenses)}</Text>
                            </HStack>
                        </Stat.HelpText>
                    </Stat.Root>
                )}
            </Card.Body>
        </Card.Root>
    );
};


