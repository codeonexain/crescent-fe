"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const RequestMethods_1 = require("@/lib/RequestMethods");
const API_BASE = '/api/v1/employees';
const employeeService = {
    async createEmployee(payload) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.post(API_BASE, payload);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error creating employee:', error);
            throw error;
        }
    },
    async fetchEmployees() {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.get(API_BASE);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error fetching employees:', error);
            throw error;
        }
    },
    async getEmployeeById(id) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.get(`${API_BASE}/${id}`);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error fetching employee by id:', error);
            throw error;
        }
    },
    async updateEmployee(id, payload) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.patch(`${API_BASE}/${id}`, payload);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error updating employee:', error);
            throw error;
        }
    },
    async deleteEmployee(id) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.delete(`${API_BASE}/${id}`);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error deleting employee:', error);
            throw error;
        }
    },
};
exports.default = employeeService;
//# sourceMappingURL=employee.service.js.map