"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const RequestMethods_1 = require("@/lib/RequestMethods");
const API_BASE = "/api/v1/user-roles";
const userRolesService = {
    async deleteRole(id) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.delete(`${API_BASE}/${id}`);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error("Error deleting role:", error);
            throw error;
        }
    },
    async updateRole(id, payload) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.patch(`${API_BASE}/${id}`, payload);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error("Error updating role:", error);
            throw error;
        }
    },
    async getRoleById(id) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.get(`${API_BASE}/${id}`);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error("Error fetching role by id:", error);
            throw error;
        }
    },
    async createRole(payload) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.post(API_BASE, payload);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error("Error creating role:", error);
            throw error;
        }
    },
    async fetchRoles() {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.get(API_BASE);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error("Error fetching roles:", error);
            throw error;
        }
    },
};
exports.default = userRolesService;
//# sourceMappingURL=user-roles.service.js.map