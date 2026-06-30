"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDevice = deleteDevice;
exports.updateDevice = updateDevice;
exports.getDeviceById = getDeviceById;
exports.getDevices = getDevices;
exports.createDevice = createDevice;
async function deleteDevice(id) {
    var _a;
    try {
        const response = await RequestMethods_1.userRequest.delete(`${DEVICES_API_URL}/${id}`);
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
async function updateDevice(id, device) {
    var _a;
    try {
        const response = await RequestMethods_1.userRequest.patch(`${DEVICES_API_URL}/${id}`, device, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
async function getDeviceById(id) {
    var _a;
    try {
        const response = await RequestMethods_1.userRequest.get(`${DEVICES_API_URL}/${id}`);
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
async function getDevices() {
    var _a;
    try {
        const response = await RequestMethods_1.userRequest.get(DEVICES_API_URL);
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
const RequestMethods_1 = require("@/lib/RequestMethods");
const DEVICES_API_URL = '/api/v1/devices';
async function createDevice(device) {
    var _a;
    try {
        const response = await RequestMethods_1.userRequest.post(DEVICES_API_URL, device, {
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
//# sourceMappingURL=device.service.js.map