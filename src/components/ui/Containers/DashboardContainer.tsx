import {Box, Flex, HStack, Separator, Stack} from "@chakra-ui/react"
import type {ReactNode} from "react";
import Sidebar from "@/components/ui/Navigation/Sidebar.tsx";

interface DashStructure {
    dashHeader: ReactNode
    children?: ReactNode

}

const DashboardContainer = ({dashHeader, children}: DashStructure) => {
    return (
        <HStack w={"100%"} h={"100%"} alignItems={"start"}>
            <Sidebar/>
            <Stack
                paddingTop={6}
                padding={6}
                justify={"stretch"}
                align={"stretch"}
                w={"100%"}
            >
                <Box>
                    {dashHeader}
                </Box>
                <Separator/>
                <Flex direction={{base: "column"}} gap={"0.5rem"}>
                    {children}
                </Flex>
            </Stack>
        </HStack>

    )
}

export default DashboardContainer;