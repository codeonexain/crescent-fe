export interface CreateVendorPayload {
    vendorName: string;
    cityId: number | string;
    address: string;
    emailId: string;
    contactPerson: string;
    primaryMobile: string;
    secondaryMobile: string;
    isActive: boolean;
}
declare const vendorService: {
    createVendor(payload: CreateVendorPayload): Promise<any>;
    fetchVendors(params?: {
        cityId?: number | string;
    }): Promise<any>;
    getVendorById(id: number | string): Promise<any>;
    updateVendor(id: number | string, payload: CreateVendorPayload): Promise<any>;
    deleteVendor(id: number | string): Promise<any>;
};
export default vendorService;
