"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const RequestMethods_1 = require("@/lib/RequestMethods");
const API_BASE = '/api/v1/zone-employees';
const zoneEmployeeService = {
    async deleteZoneEmployeeAssignment(id) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.delete(`${API_BASE}/${id}`);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error deleting zone-employee assignment:', error);
            throw error;
        }
    },
    async updateZoneEmployeeAssignment(id, payload) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.patch(`${API_BASE}/${id}`, payload);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error updating zone-employee assignment:', error);
            throw error;
        }
    },
    async assignEmployeeToZone(payload) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.post(API_BASE, payload);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error assigning employee to zone:', error);
            throw error;
        }
    },
    async fetchZoneEmployeeAssignmentById(id) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.get(`${API_BASE}/${id}`);
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error fetching zone-employee assignment by id:', error);
            throw error;
        }
    },
    async fetchZoneEmployeeAssignments(params) {
        var _a;
        try {
            const response = await RequestMethods_1.userRequest.get(API_BASE, { params });
            return ((_a = response.data) === null || _a === void 0 ? void 0 : _a.data) || response.data;
        }
        catch (error) {
            console.error('Error fetching zone-employee assignments:', error);
            throw error;
        }
    },
};
exports.default = zoneEmployeeService;
//# sourceMappingURL=zone-employee.service.js.map