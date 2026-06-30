"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const RequestMethods_1 = require("@/lib/RequestMethods");
const API_BASE = '/api/v1/vendors';
const vendorService = {
    async createVendor(payload) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.post(API_BASE, payload);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error creating vendor:', error);
            throw error;
        }
    },
    async fetchVendors(params) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.get(API_BASE, { params });
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error fetching vendors:', error);
            throw error;
        }
    },
    async getVendorById(id) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.get(`${API_BASE}/${id}`);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error fetching vendor by id:', error);
            throw error;
        }
    },
    async updateVendor(id, payload) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.patch(`${API_BASE}/${id}`, payload);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error updating vendor:', error);
            throw error;
        }
    },
    async deleteVendor(id) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.delete(`${API_BASE}/${id}`);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error deleting vendor:', error);
            throw error;
        }
    },
};
exports.default = vendorService;
//# sourceMappingURL=vendor.service.js.map