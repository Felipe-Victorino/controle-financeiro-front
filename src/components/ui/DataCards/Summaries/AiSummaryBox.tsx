import {Box, Spinner, Text, Card, Button, VStack} from "@chakra-ui/react";
import {useRequest} from "@/hooks/useRequest.ts";
import {GeminiService} from "@/services/GeminiService.ts";
import {useEffect} from "react";

const AiSummaryBox = () => {

    const {loading, run, data, error} = useRequest<{ response: string }>();

    const loadResult = () => {
        run(async () => {
            return (await GeminiService.instance.getTransactionSummary()).data
        })
    }

    useEffect(() => {
        loadResult();
    }, [])

    const isLoading = loading || (data === null && !error);


    return (
        <Card.Root>
            <Card.Header></Card.Header>
            <Card.Body>
                <Box>
                    {isLoading ? <Spinner/> : error ? (<VStack>
                            <Text>Não foi possível ver o resultado da IA</Text>
                            <Button size="xs" onClick={loadResult}>Tentar novamente</Button>
                        </VStack>)
                        : <Text whiteSpace="pre-wrap">{data?.response}</Text>}
                </Box>
            </Card.Body>
            <Card.Footer>A IA pode errar, tome cuidado</Card.Footer>
        </Card.Root>

    )
}
export default AiSummaryBox;