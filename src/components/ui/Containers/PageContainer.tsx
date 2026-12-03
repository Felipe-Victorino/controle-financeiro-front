import {HStack, VStack} from "@chakra-ui/react";
import type {ReactNode} from "react";
import PageHeader from "@/components/ui/Header/Header.tsx";


const PageContainer = ({children}: { children: ReactNode }) => {

    return (
        <VStack
            justify={"center"}
            align={"center"}
            w={{base: "100%"}}
            h={"100%"}
        >
            <VStack w={{base: "100%"}} h={"100%"} gap={"5%"}>
                <PageHeader/>
                <HStack h={"100%"} w={"100%"} paddingTop={{base: "8%", md: "6%"}} alignItems={"flex-start"}>
                    {children}

                </HStack>

            </VStack>
        </VStack>
    )
};
export default PageContainer;