export type ExportParams = {
    format: "csv" | "pdf";
    walletId?: string;
    categoryId?: number;
    type?: "EXPENSE" | "RECEIPT";
    from?: string;   // yyyy-MM-dd
    to?: string;
};