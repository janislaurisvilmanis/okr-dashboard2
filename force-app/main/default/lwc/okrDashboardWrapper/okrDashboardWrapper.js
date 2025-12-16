import { LightningElement } from 'lwc';
import USER_ID from '@salesforce/user/Id';

export default class OkrDashboardWrapper extends LightningElement {
    userId = USER_ID;
    year = new Date().getFullYear().toString(); // piemēram, '2025'
}
