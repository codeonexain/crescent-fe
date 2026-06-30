export declare function deleteDeviceCombo(id: number): Promise<any>;
export declare function updateDeviceCombo(id: number, combo: DeviceCombo): Promise<any>;
export declare function getDeviceComboById(id: number): Promise<any>;
export declare function getDeviceCombos(): Promise<any>;
export interface DeviceCombo {
    comboName: string;
    isActive: boolean;
}
export declare function createDeviceCombo(combo: DeviceCombo): Promise<any>;
