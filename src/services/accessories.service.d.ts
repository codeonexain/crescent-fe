export declare function deleteAccessory(id: number): Promise<any>;
export declare function updateAccessory(id: number, accessory: Accessory): Promise<any>;
export interface Accessory {
    accessoryName: string;
    isActive: boolean;
}
export declare function createAccessory(accessory: Accessory): Promise<any>;
export declare function getAccessories(): Promise<any>;
export declare function getAccessoryById(id: number): Promise<any>;
