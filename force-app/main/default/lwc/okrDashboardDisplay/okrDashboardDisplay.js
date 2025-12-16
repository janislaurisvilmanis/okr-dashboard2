import { LightningElement, api, wire } from 'lwc';
import getObjectivesWithKeyResults from '@salesforce/apex/OKRController.getObjectivesWithKeyResults';
import USER_ID from '@salesforce/user/Id';

export default class OkrDashboardDisplay extends LightningElement {
    @api selectedYear = new Date().getFullYear().toString();
    userId = USER_ID;

    objectives = [];
    error;

    @wire(getObjectivesWithKeyResults, { userId: '$userId', year: '$selectedYear' })
    wiredObjectives({ error, data }) {
        if (data) {
            this.objectives = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.objectives = [];
        }
    }
}
