export interface CreateRolePayload {
    roleName: string;
    description: string;
    isActive: boolean;
}
declare const userRolesService: {
    deleteRole(id: number | string): Promise<any>;
    updateRole(id: number | string, payload: CreateRolePayload): Promise<any>;
    getRoleById(id: number | string): Promise<any>;
    createRole(payload: CreateRolePayload): Promise<any>;
    fetchRoles(): Promise<any>;
};
export default userRolesService;
