// Adapter pattern: code UI luôn gọi qua các hàm này.
// Khi chuyển sang data thật, chỉ cần thay implementation bên trong từng file.
// Nhờ vậy việc scale lên Shopify, Meta Graph API, database... sẽ rất ít rủi ro.

export * from "./brands";
export * from "./channels";
export * from "./posts";
export * from "./stats";
export * from "./shopify";
