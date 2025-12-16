import { LightningElement, track } from 'lwc';

export default class CreateObjective extends LightningElement {
    @track objectiveName = '';
    @track objectiveYear = '';

    handleNameChange(event) {
        this.objectiveName = event.target.value;
    }

    handleYearChange(event) {
        this.objectiveYear = event.target.value;
    }

    handleSuccess() {
        this.objectiveName = '';
        this.objectiveYear = '';
        alert('Objective Created!');
    }
}
