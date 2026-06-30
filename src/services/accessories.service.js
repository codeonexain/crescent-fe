"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAccessory = deleteAccessory;
exports.updateAccessory = updateAccessory;
exports.createAccessory = createAccessory;
exports.getAccessories = getAccessories;
exports.getAccessoryById = getAccessoryById;
async function deleteAccessory(id) {
    var _a;
    try {
        const response = await axios_1.default.delete(`${ACCESSORIES_API_URL}/${id}`);
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
async function updateAccessory(id, accessory) {
    var _a;
    try {
        const response = await axios_1.default.patch(`${ACCESSORIES_API_URL}/${id}`, accessory, {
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
const axios_1 = __importDefault(require("axios"));
const ACCESSORIES_API_URL = '/api/v1/accessories';
async function createAccessory(accessory) {
    var _a;
    try {
        const response = await axios_1.default.post(ACCESSORIES_API_URL, accessory, {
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
async function getAccessories() {
    var _a;
    try {
        const response = await RequestMethods_1.userRequest.get(ACCESSORIES_API_URL);
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
async function getAccessoryById(id) {
    var _a;
    try {
        const response = await RequestMethods_1.userRequest.get(`${ACCESSORIES_API_URL}/${id}`);
        return response.data;
    }
    catch (error) {
        throw ((_a = error.response) === null || _a === void 0 ? void 0 : _a.data) || error;
    }
}
const RequestMethods_1 = require("@/lib/RequestMethods");
//# sourceMappingURL=accessories.service.js.map