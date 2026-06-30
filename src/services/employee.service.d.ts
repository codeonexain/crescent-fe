export interface CreateEmployeePayload {
    emailId: string;
    primaryMobileNo: string;
    cnic: string;
    designation: string;
    nextOfKin: string;
    nextOfKinContact: string;
    isActive: boolean;
}
declare const employeeService: {
    createEmployee(payload: CreateEmployeePayload): Promise<any>;
    fetchEmployees(): Promise<any>;
    getEmployeeById(id: number | string): Promise<any>;
    updateEmployee(id: number | string, payload: CreateEmployeePayload): Promise<any>;
    deleteEmployee(id: number | string): Promise<any>;
};
export default employeeService;
