"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOutOfStockItems = exports.getLowStockItems = exports.getDashboardStats = exports.bulkCreateItems = exports.bulkIssuance = void 0;
const RequestMethods_1 = require("@/lib/RequestMethods");
const bulkIssuance = async (data) => {
    if (!data)
        throw new Error("Issuance data is required");
    try {
        const response = await RequestMethods_1.userRequest.post("/api/v1/bulk/issuance", data);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.bulkIssuance = bulkIssuance;
const bulkCreateItems = async (data) => {
    if (!data)
        throw new Error("Bulk items data is required");
    try {
        const response = await RequestMethods_1.userRequest.post("/api/v1/bulk/items", data);
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.bulkCreateItems = bulkCreateItems;
const getDashboardStats = async () => {
    try {
        const response = await RequestMethods_1.userRequest.get("/api/v1/dashboard/stats");
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getDashboardStats = getDashboardStats;
const getLowStockItems = async () => {
    try {
        const response = await RequestMethods_1.userRequest.get("/api/v1/low-stock-items");
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getLowStockItems = getLowStockItems;
const getOutOfStockItems = async () => {
    try {
        const response = await RequestMethods_1.userRequest.get("/api/v1/out-of-stock-items");
        return response.data;
    }
    catch (error) {
        throw error;
    }
};
exports.getOutOfStockItems = getOutOfStockItems;
//# sourceMappingURL=inventory-dashboard.service.js.map