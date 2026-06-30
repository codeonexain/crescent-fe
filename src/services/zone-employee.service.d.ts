export interface AssignZoneEmployeePayload {
    zoneId: number;
    employeeId: number;
}
export interface FetchZoneEmployeeAssignmentsParams {
    zoneId?: number;
    employeeId?: number;
}
declare const zoneEmployeeService: {
    deleteZoneEmployeeAssignment(id: number): Promise<any>;
    updateZoneEmployeeAssignment(id: number, payload: {
        zoneId: number;
        employeeId: number;
    }): Promise<any>;
    assignEmployeeToZone(payload: AssignZoneEmployeePayload): Promise<any>;
    fetchZoneEmployeeAssignmentById(id: number): Promise<any>;
    fetchZoneEmployeeAssignments(params?: FetchZoneEmployeeAssignmentsParams): Promise<any>;
};
export default zoneEmployeeService;
