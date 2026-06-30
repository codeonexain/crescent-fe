"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDeviceCombo = deleteDeviceCombo;
exports.updateDeviceCombo = updateDeviceCombo;
exports.getDeviceComboById = getDeviceComboById;
exports.getDeviceCombos = getDeviceCombos;
exports.createDeviceCombo = createDeviceCombo;
async function deleteDeviceCombo(id) {
    var _a;
    try {
        const response = await axios_1.default.delete(`${DEVICE_COMBO_API_URL}/${id}`);
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
async function updateDeviceCombo(id, combo) {
    var _a;
    try {
        const response = await axios_1.default.patch(`${DEVICE_COMBO_API_URL}/${id}`, combo, {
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
async function getDeviceComboById(id) {
    var _a;
    try {
        const response = await RequestMethods_1.userRequest.get(`${DEVICE_COMBO_API_URL}/${id}`);
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
async function getDeviceCombos() {
    var _a;
    try {
        const response = await RequestMethods_1.userRequest.get(DEVICE_COMBO_API_URL);
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
const axios_1 = __importDefault(require("axios"));
const RequestMethods_1 = require("@/lib/RequestMethods");
const DEVICE_COMBO_API_URL = '/api/v1/device-combos';
async function createDeviceCombo(combo) {
    var _a;
    try {
        const response = await axios_1.default.post(DEVICE_COMBO_API_URL, combo, {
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
//# sourceMappingURL=device-combo.service.js.map