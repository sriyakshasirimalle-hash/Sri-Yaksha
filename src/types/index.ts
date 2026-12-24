export type CatalogKind='services'|'products'|'projects';
export interface CatalogItem {id:string;title:string;description:string;technologies:string[];published:boolean;sortOrder:number;slug?:string;features?:string[];benefits?:string[];imageUrl?:string|null;link?:string|null}
export type InquiryStatus='NEW'|'CONTACTED'|'IN_PROGRESS'|'COMPLETED';
export type InquiryEmail={kind:"CLIENT_CONFIRMATION"|"COMPANY_NOTIFICATION";status:"PENDING"|"SENDING"|"SENT"|"FAILED";attempts:number;sentAt:string|null};
export interface Inquiry {emails?:InquiryEmail[];id:string;name:string;email:string;phone:string;company?:string;serviceName:string;budget?:string;message:string;status:InquiryStatus;createdAt:string;updatedAt:string}
export interface Page<T>{items:T[];total:number;page:number;limit:number}
export interface Admin {id:string;email:string}
