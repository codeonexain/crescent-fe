export declare function deleteDevice(id: number): Promise<any>;
export declare function updateDevice(id: number, device: Device): Promise<any>;
export declare function getDeviceById(id: number): Promise<any>;
export declare function getDevices(): Promise<any>;
export interface Device {
    deviceName: string;
    isActive: boolean;
}
export declare function createDevice(device: Device): Promise<any>;
