"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const RequestMethods_1 = require("@/lib/RequestMethods");
const API_BASE = '/api/v1/roles';
const rolesService = {
    async getAllRoles() {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.get(API_BASE);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error fetching all roles:', error);
            throw error;
        }
    }
};
exports.default = rolesService;
//# sourceMappingURL=roles.services.js.map