import {Text} from "@chakra-ui/react"
import {formatCurrency} from "@/utils/format.ts";

export const AmountText = ({type, value}: { type: "RECEIPT" | "EXPENSE"; value: number }) => (
    <Text fontWeight="semibold" fontVariantNumeric="tabular-nums"
          color={type === "RECEIPT" ? "green.600" : "red.600"}>
        {type === "RECEIPT" ? "+ " : "- "}{formatCurrency(value)}
    </Text>
);