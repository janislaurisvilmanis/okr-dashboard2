import { LightningElement, track } from 'lwc';
import createObjective from '@salesforce/apex/OKRController.createObjective';
import USER_ID from '@salesforce/user/Id';

export default class CreateObjectiveForm extends LightningElement {
    @track name = '';
    @track year = '';

    get yearOptions() {
        const startYear = 2023;
        const endYear = 2030;
        const years = [];
        for (let i = startYear; i <= endYear; i++) {
            years.push({ label: i.toString(), value: i.toString() });
        }
        return years;
    }

    handleChange(event) {
        const { name, value } = event.target;
        this[name] = value;
    }

    handleSubmit() {
        if (!this.name || !this.year) {
            alert('Please fill in all fields');
            return;
        }

        createObjective({ name: this.name, year: this.year, ownerId: USER_ID })
            .then(() => {
                alert('Objective created!');
                this.name = '';
                this.year = '';
                this.dispatchEvent(new CustomEvent('objectivecreated'));
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Failed to create objective.');
            });
    }
}
