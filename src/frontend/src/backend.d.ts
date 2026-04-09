import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactSubmission {
    id: bigint;
    name: string;
    email: string;
    workDetails: string;
    timestamp: bigint;
    mobile: string;
}
export interface backendInterface {
    getContacts(): Promise<Array<ContactSubmission>>;
    submitContact(name: string, email: string, mobile: string, workDetails: string): Promise<boolean>;
}
